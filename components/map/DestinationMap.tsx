import Link from "next/link";
import { ArrowRight, MapPin, Navigation, Route } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const mapDestinations = [
  {
    name: "Bahía Inglesa",
    type: "Costa y playas",
    location: "Caldera, Región de Atacama",
    description: "Playas de aguas claras y experiencia turística familiar.",
    position: "left-[28%] top-[55%]",
  },
  {
    name: "Parque Nacional Pan de Azúcar",
    type: "Naturaleza protegida",
    location: "Chañaral, Región de Atacama",
    description: "Paisajes desérticos frente al mar y biodiversidad única.",
    position: "left-[22%] top-[28%]",
  },
  {
    name: "Nevado Ojos del Salado",
    type: "Alta montaña",
    location: "Cordillera de los Andes",
    description: "Destino de aventura y uno de los volcanes más altos del mundo.",
    position: "left-[74%] top-[48%]",
  },
  {
    name: "Laguna Santa Rosa",
    type: "Altiplano",
    location: "Parque Nacional Nevado Tres Cruces",
    description: "Paisaje altiplánico con fauna andina y cielos despejados.",
    position: "left-[66%] top-[62%]",
  },
  {
    name: "Parque El Morado",
    type: "Senderismo",
    location: "Zona cordillerana",
    description: "Paisajes de montaña, caminatas y naturaleza al aire libre.",
    position: "left-[58%] top-[78%]",
  },
];

export default function DestinationMap() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-14 md:px-6 md:pb-20">
      <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c76b2a] md:text-sm">
            Mapa turístico
          </p>

          <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-[#241811] md:text-5xl">
            Ubicación visual de los destinos evaluados
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#75685c] md:text-base md:leading-7">
            Explora los principales atractivos incluidos en la plataforma y
            accede rápidamente a la evaluación de cada destino.
          </p>
        </div>

        <Button
          asChild
          className="h-11 rounded-full bg-[#241811] px-6 text-white hover:bg-[#3a281d] md:h-12"
        >
          <Link href="/vote">
            Evaluar un destino
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="overflow-hidden border-[#ead7c0] bg-white shadow-sm lg:col-span-3">
          <CardContent className="p-0">
            <div className="relative min-h-[460px] overflow-hidden bg-[#f1dfc8]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(199,107,42,0.24),transparent_28%),radial-gradient(circle_at_70%_70%,rgba(36,24,17,0.18),transparent_28%),linear-gradient(135deg,#fff8ed_0%,#ead7c0_45%,#c79a68_100%)]" />

              <div className="absolute left-[10%] top-[12%] h-[76%] w-[80%] rounded-[45%] border border-[#8f4318]/20 bg-white/15 shadow-inner backdrop-blur-[1px]" />

              <div className="absolute left-[18%] top-[20%] h-[58%] w-[16%] rotate-[-8deg] rounded-full bg-[#c76b2a]/20 blur-xl" />
              <div className="absolute left-[55%] top-[18%] h-[70%] w-[20%] rotate-[12deg] rounded-full bg-[#241811]/10 blur-xl" />
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/50 to-transparent" />

              <div className="absolute left-6 top-6 rounded-3xl border border-[#ead7c0] bg-white/80 p-4 shadow-sm backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff4e8]">
                    <Navigation className="h-5 w-5 text-[#c76b2a]" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#241811]">
                      Región de Atacama
                    </p>
                    <p className="text-xs text-[#75685c]">
                      Mapa referencial de atractivos
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 rounded-3xl border border-[#ead7c0] bg-white/80 p-4 shadow-sm backdrop-blur">
                <div className="flex items-center gap-2 text-sm text-[#75685c]">
                  <Route className="h-4 w-4 text-[#c76b2a]" />
                  Costa, desierto, altiplano y cordillera
                </div>
              </div>

              {mapDestinations.map((destination, index) => (
                <Link
                  key={destination.name}
                  href={`/vote?destination=${encodeURIComponent(
                    destination.name
                  )}`}
                  className={`group absolute ${destination.position}`}
                >
                  <div className="relative">
                    <div className="absolute inset-0 h-9 w-9 animate-ping rounded-full bg-[#c76b2a]/30" />

                    <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#c76b2a] text-white shadow-lg transition group-hover:scale-110">
                      <MapPin className="h-5 w-5" />
                    </div>

                    <div className="absolute left-1/2 top-11 z-20 hidden w-56 -translate-x-1/2 rounded-2xl border border-[#ead7c0] bg-white p-4 shadow-xl group-hover:block">
                      <p className="text-xs font-bold text-[#c76b2a]">
                        #{index + 1} · {destination.type}
                      </p>

                      <p className="mt-1 font-bold text-[#241811]">
                        {destination.name}
                      </p>

                      <p className="mt-2 text-xs leading-5 text-[#75685c]">
                        {destination.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          {mapDestinations.map((destination, index) => (
            <Card
              key={destination.name}
              className="border-[#ead7c0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#fff4e8] text-sm font-bold text-[#c76b2a]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c76b2a]">
                      {destination.type}
                    </p>

                    <h3 className="mt-1 text-lg font-bold text-[#241811]">
                      {destination.name}
                    </h3>

                    <p className="mt-1 text-sm text-[#75685c]">
                      {destination.location}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#75685c]">
                      {destination.description}
                    </p>

                    <Button
                      asChild
                      variant="outline"
                      className="mt-4 h-10 rounded-full border-[#c76b2a]/30 px-4 text-[#8f4318] hover:bg-[#fff4e8]"
                    >
                      <Link
                        href={`/vote?destination=${encodeURIComponent(
                          destination.name
                        )}`}
                      >
                        Evaluar
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}