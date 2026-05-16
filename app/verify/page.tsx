import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function VerifyPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-12 flex items-center justify-center">
      <Card className="max-w-xl w-full bg-zinc-900 border-white/10 text-white">
        <CardContent className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-orange-500/20 flex items-center justify-center">
              <ShieldCheck className="w-10 h-10 text-orange-400" />
            </div>
          </div>

          <h1 className="text-3xl font-bold">
            Verificación de correo
          </h1>

          <p className="text-zinc-400 mt-4">
            Esta pantalla será utilizada para validar el código OTP enviado por correo electrónico. 
            Por ahora forma parte de la estructura inicial del MVP.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Button asChild className="w-full rounded-xl">
              <Link href="/vote">
                Continuar evaluación
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="w-full rounded-xl bg-transparent border-white/10 text-white hover:bg-white/10"
            >
              <Link href="/">
                Volver al inicio
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}