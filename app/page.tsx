import Link from "next/link";
import DestinationMap from "@/components/map/DestinationMap";

import {
  ArrowRight,
  BarChart3,
  Compass,
  Languages,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const destinations = [
  {
    name: "Bahía Inglesa",
    tag: "Costa y playas",
    description:
      "Destino costero de la Región de Atacama, reconocido por sus playas, aguas claras y experiencia turística familiar.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Bah%C3%ADa%20Inglesa%20%2815295092841%29.jpg",
    credit: "Foto: Matias Daza / Wikimedia Commons",
  },
  {
    name: "Parque Nacional Pan de Azúcar",
    tag: "Naturaleza protegida",
    description:
      "Área natural con paisajes desérticos frente al mar, biodiversidad única y rutas escénicas.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Parque%20Nacional%20Pan%20de%20Azucar.jpg",
    credit: "Foto: Wikimedia Commons",
  },
  {
    name: "Nevado Ojos del Salado",
    tag: "Alta montaña",
    description:
      "Ícono del turismo de aventura y volcán de gran altura ubicado en la cordillera de los Andes.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Volcano%20Ojos%20del%20Salado%20%284320899968%29.jpg",
    credit: "Foto: sergejf / Wikimedia Commons",
  },
  {
    name: "Parque El Morado",
    tag: "Senderismo",
    description:
      "Paisaje cordillerano de alta montaña, ideal para caminatas, naturaleza y experiencias al aire libre.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/El%20Morado%20National%20Park%2C%20Chile.jpg",
    credit: "Foto: Wikimedia Commons",
  },
  {
    name: "Laguna Santa Rosa",
    tag: "Altiplano",
    description:
      "Paisaje altiplánico de la Región de Atacama, con fauna andina, cielos despejados y gran valor natural.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Laguna%20Santa%20Rosa%2C%20Parque%20nacional%20Nevado%20Tres%20Cruces%2C%20III%20Regi%C3%B3n%20de%20Atacama%2C%20Chile.jpg",
    credit: "Foto: Carlos Teixidor Cadenas / Wikimedia Commons",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f8efe2] text-[#241811]">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Paisaje%20del%20Parque%20Nacional%20Pan%20de%20Az%C3%BAcar.jpg"
            alt="Paisaje del Parque Nacional Pan de Azúcar"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#160d08]/90 via-[#3b2416]/70 to-[#c76b2a]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8efe2] via-[#f8efe2]/20 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-32">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-medium text-white backdrop-blur md:mb-6 md:text-sm">
              <MapPin className="h-4 w-4 text-orange-300" />
              Plataforma de Votación Turística
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-7xl">
              Evalúa la experiencia turística en Atacama
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-orange-50 md:mt-6 md:text-xl md:leading-8">
              Una aplicación simple, moderna e intuitiva para recopilar opiniones
              de turistas, residentes y trabajadores del sector turístico.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10 md:gap-4">
              <Button
                asChild
                className="h-12 rounded-full bg-[#c76b2a] px-6 text-base text-white hover:bg-[#a95620]"
              >
                <Link href="/vote">
                  Comenzar evaluación
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-white/30 bg-white/10 px-6 text-base text-white backdrop-blur hover:bg-white/20"
              >
                <Link href="/admin">Ver dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* RESUMEN */}
      <section className="mx-auto -mt-8 max-w-7xl px-5 md:-mt-10 md:px-6">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-4">
          <Card className="border-[#ead7c0] bg-white/95 shadow-sm backdrop-blur">
            <CardContent className="p-5 md:p-6">
              <Star className="mb-4 h-6 w-6 text-[#c76b2a] md:h-7 md:w-7" />

              <h3 className="text-base font-semibold text-[#241811] md:text-lg">
                Votación simple
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#75685c]">
                Flujo rápido en 3 pasos con calificación de 1 a 5 estrellas.
              </p>
            </CardContent>
          </Card>

          <Card className="border-[#ead7c0] bg-white/95 shadow-sm backdrop-blur">
            <CardContent className="p-5 md:p-6">
              <Languages className="mb-4 h-6 w-6 text-[#c76b2a] md:h-7 md:w-7" />

              <h3 className="text-base font-semibold text-[#241811] md:text-lg">
                Multiidioma
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#75685c]">
                Interfaz preparada en español e inglés para visitantes.
              </p>
            </CardContent>
          </Card>

          <Card className="border-[#ead7c0] bg-white/95 shadow-sm backdrop-blur">
            <CardContent className="p-5 md:p-6">
              <BarChart3 className="mb-4 h-6 w-6 text-[#c76b2a] md:h-7 md:w-7" />

              <h3 className="text-base font-semibold text-[#241811] md:text-lg">
                Datos útiles
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#75685c]">
                Dashboard con KPIs, filtros, ranking y exportación CSV.
              </p>
            </CardContent>
          </Card>

          <Card className="border-[#ead7c0] bg-white/95 shadow-sm backdrop-blur">
            <CardContent className="p-5 md:p-6">
              <ShieldCheck className="mb-4 h-6 w-6 text-[#c76b2a] md:h-7 md:w-7" />

              <h3 className="text-base font-semibold text-[#241811] md:text-lg">
                MVP escalable
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#75685c]">
                Base lista para PWA, seguridad, OTP y despliegue público.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* DESTINOS */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-6 md:py-20">
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c76b2a] md:text-sm">
              Destinos destacados
            </p>

            <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-[#241811] md:text-5xl">
              Atractivos turísticos listos para ser evaluados
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#75685c] md:text-base md:leading-7">
              Cada evaluación permite obtener información relevante para mejorar
              la experiencia de visitantes y fortalecer la gestión turística.
            </p>
          </div>

          <Button
            asChild
            className="h-11 rounded-full bg-[#241811] px-6 text-white hover:bg-[#3a281d] md:h-12"
          >
            <Link href="/vote">
              Ir a votar
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {destinations.map((destination, index) => (
            <Card
              key={destination.name}
              className={`overflow-hidden border-[#ead7c0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                index === destinations.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-56 overflow-hidden md:h-72">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                <CardContent className="flex flex-col justify-between p-6 md:p-7">
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-[#c76b2a]">
                        <MapPin className="h-4 w-4" />
                        Chile
                      </div>

                      <span className="rounded-full bg-[#f8efe2] px-3 py-1 text-xs font-semibold text-[#8f4318]">
                        {destination.tag}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-[#241811] md:text-3xl">
                      {destination.name}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#75685c] md:mt-4 md:text-base md:leading-8">
                      {destination.description}
                    </p>

                    <p className="mt-4 text-xs leading-5 text-[#9b8a78]">
                      {destination.credit}
                    </p>
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    className="mt-6 w-fit rounded-full border-[#c76b2a]/30 px-5 text-[#8f4318] hover:bg-[#fff4e8]"
                  >
                    <Link
                      href={`/vote?destination=${encodeURIComponent(
                        destination.name
                      )}`}
                    >
                      Evaluar destino
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* MAPA TURÍSTICO */}
      <DestinationMap />

      {/* COMO FUNCIONA */}
      <section className="mx-auto max-w-7xl px-5 pb-14 md:px-6 md:pb-20">
        <div className="rounded-[1.75rem] bg-[#241811] p-6 text-white shadow-xl md:rounded-[2rem] md:p-12">
          <div className="mb-8 max-w-3xl md:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-300 md:text-sm">
              Cómo funciona
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">
              Una experiencia clara, rápida e intuitiva
            </h2>

            <p className="mt-4 text-sm leading-6 text-orange-50/80 md:text-base md:leading-7">
              El usuario completa una evaluación simple y los resultados quedan
              disponibles para análisis en el panel administrador.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6">
              <p className="text-2xl font-bold text-orange-300 md:text-3xl">
                01
              </p>

              <h3 className="mt-4 text-lg font-semibold md:mt-5 md:text-xl">
                Selecciona destino
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/70 md:text-base md:leading-7">
                El usuario elige el atractivo turístico que desea evaluar.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6">
              <p className="text-2xl font-bold text-orange-300 md:text-3xl">
                02
              </p>

              <h3 className="mt-4 text-lg font-semibold md:mt-5 md:text-xl">
                Califica la experiencia
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/70 md:text-base md:leading-7">
                Registra una calificación y puede agregar un comentario.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6">
              <p className="text-2xl font-bold text-orange-300 md:text-3xl">
                03
              </p>

              <h3 className="mt-4 text-lg font-semibold md:mt-5 md:text-xl">
                Visualiza resultados
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/70 md:text-base md:leading-7">
                Los datos alimentan KPIs, ranking y reportes exportables.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="mx-auto max-w-7xl px-5 pb-14 md:px-6 md:pb-20">
        <div className="overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#c76b2a] to-[#6b3418] p-8 text-center text-white shadow-xl md:rounded-[2rem] md:p-14">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/15 md:h-14 md:w-14">
            <Compass className="h-6 w-6 md:h-7 md:w-7" />
          </div>

          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight md:mt-6 md:text-5xl">
            Tu opinión ayuda a mejorar el turismo en Atacama
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-orange-50 md:mt-5 md:text-base md:leading-8">
            Participa evaluando tu experiencia y contribuye con información útil
            para fortalecer los destinos turísticos de la región.
          </p>

          <Button
            asChild
            className="mt-7 h-12 rounded-full bg-white px-7 text-[#8f4318] hover:bg-orange-50 md:mt-8"
          >
            <Link href="/vote">
              Comenzar ahora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-[#ead7c0] bg-[#fff8ed] py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 text-sm text-[#75685c] md:flex-row md:items-center md:justify-between md:px-6">
          <p className="font-medium text-[#241811]">
            VotaAtacama — MVP Plataforma de Votación Turística
          </p>

          <p>Experiencia turística, datos y participación ciudadana.</p>
        </div>
      </footer>
    </main>
  );
}