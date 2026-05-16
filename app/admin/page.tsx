"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
  Activity,
  ArrowLeft,
  BarChart3,
  Download,
  LogOut,
  MapPin,
  MessageSquare,
  PieChart,
  Search,
  Star,
  Trophy,
  Users,
} from "lucide-react";

type Vote = {
  id: number;
  name: string;
  email: string;
  destination: string;
  rating: number;
  comment: string | null;
  segment: string | null;
  language: string | null;
  created_at: string;
};

export default function AdminPage() {
  const router = useRouter();

  const [votes, setVotes] = useState<Vote[]>([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);

  const [destinationFilter, setDestinationFilter] = useState("Todos");
  const [segmentFilter, setSegmentFilter] = useState("Todos");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function checkSessionAndFetchVotes() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/admin/login");
        return;
      }

      setAuthLoading(false);

      const { data, error } = await supabase
        .from("votes")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("ERROR SUPABASE:", error);
        alert(error.message);
        setLoading(false);
        return;
      }

      setVotes(data || []);
      setLoading(false);
    }

    checkSessionAndFetchVotes();
  }, [router]);

  const destinations = [
    "Todos",
    ...new Set(votes.map((vote) => vote.destination)),
  ];

  const segments = [
    "Todos",
    ...new Set(votes.map((vote) => vote.segment || "Sin tipo")),
  ];

  const filteredVotes = votes.filter((vote) => {
    const destinationMatch =
      destinationFilter === "Todos" ||
      vote.destination === destinationFilter;

    const segmentMatch =
      segmentFilter === "Todos" ||
      (vote.segment || "Sin tipo") === segmentFilter;

    const searchText = search.toLowerCase();

    const searchMatch =
      search === "" ||
      vote.name?.toLowerCase().includes(searchText) ||
      vote.email?.toLowerCase().includes(searchText) ||
      vote.comment?.toLowerCase().includes(searchText) ||
      vote.destination?.toLowerCase().includes(searchText);

    return destinationMatch && segmentMatch && searchMatch;
  });

  const totalVotes = filteredVotes.length;

  const averageRating =
    totalVotes > 0
      ? (
          filteredVotes.reduce((sum, vote) => sum + vote.rating, 0) /
          totalVotes
        ).toFixed(1)
      : "0";

  const uniqueDestinations = new Set(
    filteredVotes.map((vote) => vote.destination)
  ).size;

  const commentsCount = filteredVotes.filter((vote) => vote.comment).length;

  const destinationRanking = destinations
    .filter((destination) => destination !== "Todos")
    .map((destination) => {
      const destinationVotes = filteredVotes.filter(
        (vote) => vote.destination === destination
      );

      const average =
        destinationVotes.length > 0
          ? (
              destinationVotes.reduce((sum, vote) => sum + vote.rating, 0) /
              destinationVotes.length
            ).toFixed(1)
          : "0";

      return {
        destination,
        total: destinationVotes.length,
        average,
      };
    })
    .filter((item) => item.total > 0)
    .sort((a, b) => Number(b.average) - Number(a.average));

  const votesByDestination = destinations
    .filter((destination) => destination !== "Todos")
    .map((destination) => {
      const count = filteredVotes.filter(
        (vote) => vote.destination === destination
      ).length;

      return {
        destination,
        count,
      };
    })
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);

  const maxDestinationVotes =
    votesByDestination.length > 0
      ? Math.max(...votesByDestination.map((item) => item.count))
      : 1;

  const averageByDestination = destinations
    .filter((destination) => destination !== "Todos")
    .map((destination) => {
      const destinationVotes = filteredVotes.filter(
        (vote) => vote.destination === destination
      );

      const average =
        destinationVotes.length > 0
          ? destinationVotes.reduce((sum, vote) => sum + vote.rating, 0) /
            destinationVotes.length
          : 0;

      return {
        destination,
        average,
        total: destinationVotes.length,
      };
    })
    .filter((item) => item.total > 0)
    .sort((a, b) => b.average - a.average);

  const segmentChart = segments
    .filter((segment) => segment !== "Todos")
    .map((segment) => {
      const count = filteredVotes.filter(
        (vote) => (vote.segment || "Sin tipo") === segment
      ).length;

      return {
        segment,
        count,
      };
    })
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);

  const maxSegmentVotes =
    segmentChart.length > 0
      ? Math.max(...segmentChart.map((item) => item.count))
      : 1;

  const exportCSV = () => {
    const headers = [
      "id",
      "name",
      "email",
      "destination",
      "rating",
      "segment",
      "language",
      "comment",
      "created_at",
    ];

    const rows = filteredVotes.map((vote) => [
      vote.id,
      vote.name,
      vote.email,
      vote.destination,
      vote.rating,
      vote.segment || "Sin tipo",
      vote.language || "",
      vote.comment || "",
      vote.created_at,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "votaatacama-votos.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8efe2]">
        <p className="text-[#75685c]">Verificando acceso...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8efe2] text-[#241811]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Paisaje%20del%20Parque%20Nacional%20Pan%20de%20Az%C3%BAcar.jpg"
            alt="Paisaje turístico de Atacama"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#160d08]/90 via-[#3b2416]/70 to-[#c76b2a]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8efe2] via-[#f8efe2]/30 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-8 md:py-12">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/25"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al inicio
            </Link>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={exportCSV}
                className="w-fit rounded-full bg-[#c76b2a] px-6 text-white hover:bg-[#a95620]"
              >
                <Download className="mr-2 h-4 w-4" />
                Exportar CSV
              </Button>

              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-fit rounded-full border-white/30 bg-white/10 px-6 text-white backdrop-blur hover:bg-white/20"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Cerrar sesión
              </Button>
            </div>
          </div>

          <div className="max-w-3xl pb-16 pt-4">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur">
              <BarChart3 className="h-4 w-4 text-orange-300" />
              Panel Administrador
            </div>

            <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
              Dashboard VotaAtacama
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-orange-50 md:text-xl">
              Visualiza evaluaciones, ranking de destinos, segmentación de
              usuarios y registros exportables para apoyar la toma de decisiones.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-12 max-w-7xl px-6 pb-20">
        {loading ? (
          <Card className="border-[#ead7c0] bg-white shadow-xl">
            <CardContent className="p-8">
              <p className="text-[#75685c]">Cargando datos...</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            <section className="grid grid-cols-1 gap-4 md:grid-cols-4">
              <Card className="border-[#ead7c0] bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4e8]">
                    <Users className="h-6 w-6 text-[#c76b2a]" />
                  </div>

                  <p className="text-sm font-medium text-[#75685c]">
                    Total votos
                  </p>

                  <p className="mt-2 text-4xl font-bold text-[#241811]">
                    {totalVotes}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-[#ead7c0] bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4e8]">
                    <Star className="h-6 w-6 text-[#c76b2a]" />
                  </div>

                  <p className="text-sm font-medium text-[#75685c]">
                    Promedio general
                  </p>

                  <p className="mt-2 text-4xl font-bold text-[#241811]">
                    {averageRating}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-[#ead7c0] bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4e8]">
                    <MapPin className="h-6 w-6 text-[#c76b2a]" />
                  </div>

                  <p className="text-sm font-medium text-[#75685c]">
                    Destinos evaluados
                  </p>

                  <p className="mt-2 text-4xl font-bold text-[#241811]">
                    {uniqueDestinations}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-[#ead7c0] bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4e8]">
                    <MessageSquare className="h-6 w-6 text-[#c76b2a]" />
                  </div>

                  <p className="text-sm font-medium text-[#75685c]">
                    Comentarios
                  </p>

                  <p className="mt-2 text-4xl font-bold text-[#241811]">
                    {commentsCount}
                  </p>
                </CardContent>
              </Card>
            </section>

            <Card className="border-[#ead7c0] bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-5 flex items-center gap-2">
                  <Search className="h-5 w-5 text-[#c76b2a]" />

                  <h2 className="text-xl font-bold text-[#241811]">
                    Filtros de análisis
                  </h2>
                </div>

                <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <Input
                    placeholder="Buscar por nombre, correo, destino o comentario..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-12 rounded-2xl border-[#ead7c0] bg-[#fff8ed] text-[#241811] placeholder:text-[#9b8a78] focus:border-[#c76b2a]"
                  />

                  <select
                    value={destinationFilter}
                    onChange={(e) => setDestinationFilter(e.target.value)}
                    className="h-12 rounded-2xl border border-[#ead7c0] bg-[#fff8ed] px-4 text-[#241811] outline-none focus:border-[#c76b2a]"
                  >
                    {destinations.map((destination) => (
                      <option key={destination} value={destination}>
                        {destination}
                      </option>
                    ))}
                  </select>

                  <select
                    value={segmentFilter}
                    onChange={(e) => setSegmentFilter(e.target.value)}
                    className="h-12 rounded-2xl border border-[#ead7c0] bg-[#fff8ed] px-4 text-[#241811] outline-none focus:border-[#c76b2a]"
                  >
                    {segments.map((segment) => (
                      <option key={segment} value={segment}>
                        {segment}
                      </option>
                    ))}
                  </select>
                </section>
              </CardContent>
            </Card>

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <Card className="border-[#ead7c0] bg-white shadow-sm lg:col-span-2">
                <CardContent className="p-6">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4e8]">
                      <Activity className="h-6 w-6 text-[#c76b2a]" />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-[#241811]">
                        Votos por destino
                      </h2>
                      <p className="text-sm text-[#75685c]">
                        Cantidad de evaluaciones recibidas por atractivo
                        turístico.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {votesByDestination.length > 0 ? (
                      votesByDestination.map((item) => {
                        const width = `${Math.max(
                          (item.count / maxDestinationVotes) * 100,
                          8
                        )}%`;

                        return (
                          <div key={item.destination}>
                            <div className="mb-2 flex items-center justify-between gap-4">
                              <p className="font-medium text-[#241811]">
                                {item.destination}
                              </p>
                              <p className="text-sm font-bold text-[#8f4318]">
                                {item.count} votos
                              </p>
                            </div>

                            <div className="h-4 overflow-hidden rounded-full bg-[#ead7c0]">
                              <div
                                className="h-full rounded-full bg-[#c76b2a]"
                                style={{ width }}
                              />
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-[#75685c]">
                        No hay datos para graficar.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#ead7c0] bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4e8]">
                      <PieChart className="h-6 w-6 text-[#c76b2a]" />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-[#241811]">
                        Segmentación
                      </h2>
                      <p className="text-sm text-[#75685c]">
                        Distribución por tipo de usuario.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {segmentChart.length > 0 ? (
                      segmentChart.map((item) => {
                        const width = `${Math.max(
                          (item.count / maxSegmentVotes) * 100,
                          10
                        )}%`;

                        return (
                          <div key={item.segment}>
                            <div className="mb-2 flex items-center justify-between">
                              <p className="font-medium text-[#241811]">
                                {item.segment}
                              </p>
                              <p className="text-sm font-bold text-[#8f4318]">
                                {item.count}
                              </p>
                            </div>

                            <div className="h-4 overflow-hidden rounded-full bg-[#ead7c0]">
                              <div
                                className="h-full rounded-full bg-[#c76b2a]"
                                style={{ width }}
                              />
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-[#75685c]">
                        No hay segmentos disponibles.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </section>

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <Card className="border-[#ead7c0] bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4e8]">
                      <Trophy className="h-6 w-6 text-[#c76b2a]" />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-[#241811]">
                        Ranking por destino
                      </h2>
                      <p className="text-sm text-[#75685c]">
                        Promedio según filtros aplicados.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {destinationRanking.length > 0 ? (
                      destinationRanking.map((item, index) => (
                        <div
                          key={item.destination}
                          className="rounded-3xl border border-[#ead7c0] bg-[#fff8ed] p-4"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm font-bold text-[#c76b2a]">
                                #{index + 1}
                              </p>

                              <p className="mt-1 font-semibold text-[#241811]">
                                {item.destination}
                              </p>

                              <p className="mt-1 text-sm text-[#75685c]">
                                {item.total} votos registrados
                              </p>
                            </div>

                            <div className="rounded-full bg-white px-3 py-1 text-sm font-bold text-[#8f4318]">
                              {item.average} ⭐
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-[#75685c]">
                        No hay votos para mostrar en este filtro.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#ead7c0] bg-white shadow-sm lg:col-span-2">
                <CardContent className="p-6">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4e8]">
                      <Star className="h-6 w-6 text-[#c76b2a]" />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-[#241811]">
                        Promedio por destino
                      </h2>
                      <p className="text-sm text-[#75685c]">
                        Comparación de evaluación promedio por atractivo.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {averageByDestination.length > 0 ? (
                      averageByDestination.map((item) => {
                        const width = `${Math.max(
                          (item.average / 5) * 100,
                          8
                        )}%`;

                        return (
                          <div key={item.destination}>
                            <div className="mb-2 flex items-center justify-between gap-4">
                              <p className="font-medium text-[#241811]">
                                {item.destination}
                              </p>

                              <p className="text-sm font-bold text-[#8f4318]">
                                {item.average.toFixed(1)} / 5
                              </p>
                            </div>

                            <div className="h-4 overflow-hidden rounded-full bg-[#ead7c0]">
                              <div
                                className="h-full rounded-full bg-[#c76b2a]"
                                style={{ width }}
                              />
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-[#75685c]">
                        No hay promedios disponibles.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </section>

            <Card className="border-[#ead7c0] bg-white shadow-sm">
              <CardContent className="p-0">
                <div className="border-b border-[#ead7c0] p-6">
                  <h2 className="text-xl font-bold text-[#241811]">
                    Últimos votos
                  </h2>

                  <p className="mt-1 text-sm text-[#75685c]">
                    Registros recientes recibidos desde la app pública.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-[#fff8ed] text-[#75685c]">
                      <tr>
                        <th className="whitespace-nowrap p-4 text-left">
                          Destino
                        </th>
                        <th className="whitespace-nowrap p-4 text-left">
                          Calificación
                        </th>
                        <th className="whitespace-nowrap p-4 text-left">
                          Tipo
                        </th>
                        <th className="whitespace-nowrap p-4 text-left">
                          Nombre
                        </th>
                        <th className="whitespace-nowrap p-4 text-left">
                          Correo
                        </th>
                        <th className="whitespace-nowrap p-4 text-left">
                          Comentario
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredVotes.map((vote) => (
                        <tr
                          key={vote.id}
                          className="border-t border-[#ead7c0] transition hover:bg-[#fff8ed]"
                        >
                          <td className="whitespace-nowrap p-4 font-medium text-[#241811]">
                            {vote.destination}
                          </td>

                          <td className="whitespace-nowrap p-4 text-[#8f4318]">
                            {vote.rating} ⭐
                          </td>

                          <td className="whitespace-nowrap p-4 text-[#75685c]">
                            {vote.segment || "Sin tipo"}
                          </td>

                          <td className="whitespace-nowrap p-4 text-[#241811]">
                            {vote.name}
                          </td>

                          <td className="whitespace-nowrap p-4 text-[#75685c]">
                            {vote.email}
                          </td>

                          <td className="min-w-[220px] p-4 text-[#75685c]">
                            {vote.comment || "Sin comentario"}
                          </td>
                        </tr>
                      ))}

                      {filteredVotes.length === 0 && (
                        <tr>
                          <td
                            colSpan={6}
                            className="p-8 text-center text-[#75685c]"
                          >
                            No hay registros para los filtros seleccionados.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </section>
    </main>
  );
}