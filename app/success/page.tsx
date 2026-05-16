import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle,
  Compass,
  Home,
  MessageSquare,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-[#f8efe2] text-[#241811]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Laguna%20Santa%20Rosa%2C%20Parque%20nacional%20Nevado%20Tres%20Cruces%2C%20III%20Regi%C3%B3n%20de%20Atacama%2C%20Chile.jpg"
            alt="Laguna Santa Rosa, Atacama"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#160d08]/90 via-[#3b2416]/70 to-[#c76b2a]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8efe2] via-[#f8efe2]/20 to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-5xl items-center px-5 py-10 md:px-6 md:py-16">
          <Card className="w-full overflow-hidden border-[#ead7c0] bg-white/95 shadow-2xl backdrop-blur">
            <CardContent className="p-6 md:p-12">
              <div className="mx-auto max-w-3xl text-center">
                <div className="mb-6 flex justify-center md:mb-8">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-[#c76b2a] opacity-30 blur-2xl" />

                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#c76b2a]/30 bg-[#fff4e8] md:h-28 md:w-28">
                      <CheckCircle className="h-10 w-10 text-[#c76b2a] md:h-14 md:w-14" />
                    </div>
                  </div>
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c76b2a] md:text-sm">
                  Evaluación enviada
                </p>

                <h1 className="mt-4 text-4xl font-bold leading-tight text-[#241811] md:text-6xl">
                  ¡Gracias por participar!
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#75685c] md:text-lg md:leading-8">
                  Tu opinión fue registrada correctamente. Esta información ayuda
                  a mejorar la experiencia turística y apoyar la toma de
                  decisiones en los destinos de Atacama.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 md:mt-10 md:grid-cols-3 md:gap-4">
                <div className="rounded-3xl border border-[#ead7c0] bg-[#fff8ed] p-5 md:p-6">
                  <Star className="mb-4 h-7 w-7 text-[#c76b2a]" />

                  <h3 className="text-lg font-semibold text-[#241811]">
                    Voto registrado
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#75685c]">
                    La evaluación ya forma parte del sistema de información
                    turística.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#ead7c0] bg-[#fff8ed] p-5 md:p-6">
                  <BarChart3 className="mb-4 h-7 w-7 text-[#c76b2a]" />

                  <h3 className="text-lg font-semibold text-[#241811]">
                    Datos actualizados
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#75685c]">
                    El dashboard puede reflejar nuevos indicadores, filtros y
                    ranking por destino.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#ead7c0] bg-[#fff8ed] p-5 md:p-6">
                  <MessageSquare className="mb-4 h-7 w-7 text-[#c76b2a]" />

                  <h3 className="text-lg font-semibold text-[#241811]">
                    Mejora continua
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#75685c]">
                    Cada comentario permite detectar oportunidades de mejora para
                    visitantes y residentes.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 md:mt-10 sm:flex-row">
                <Button
                  asChild
                  className="h-12 w-full rounded-full bg-[#c76b2a] text-white hover:bg-[#a95620]"
                >
                  <Link href="/vote">
                    Realizar otra evaluación
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-12 w-full rounded-full border-[#c76b2a]/30 bg-white text-[#8f4318] hover:bg-[#fff4e8]"
                >
                  <Link href="/">
                    <Home className="mr-2 h-5 w-5" />
                    Volver al inicio
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-12 w-full rounded-full border-[#c76b2a]/30 bg-white text-[#8f4318] hover:bg-[#fff4e8]"
                >
                  <Link href="/admin">
                    <Compass className="mr-2 h-5 w-5" />
                    Ver dashboard
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}