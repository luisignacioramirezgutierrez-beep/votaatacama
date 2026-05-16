"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { ArrowLeft, Lock, Mail } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      if (!email || !password) {
        alert("Ingresa correo y contraseña.");
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error("ERROR LOGIN:", error);
        alert("Credenciales incorrectas o usuario no autorizado.");
        return;
      }

      router.push("/admin");
    } catch (error) {
      console.error(error);
      alert("Error al iniciar sesión.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8efe2] text-[#241811]">
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Volcano%20Ojos%20del%20Salado%20%284320899968%29.jpg"
            alt="Atacama"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#160d08]/90 via-[#3b2416]/75 to-[#c76b2a]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8efe2] via-[#f8efe2]/20 to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-5xl items-center px-5 py-10">
          <div className="w-full">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/25"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al inicio
            </Link>

            <Card className="mx-auto max-w-md border-[#ead7c0] bg-white/95 shadow-2xl backdrop-blur">
              <CardContent className="p-7 md:p-8">
                <div className="mb-8 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#fff4e8]">
                    <Lock className="h-8 w-8 text-[#c76b2a]" />
                  </div>

                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#c76b2a]">
                    Acceso administrador
                  </p>

                  <h1 className="mt-3 text-4xl font-bold text-[#241811]">
                    Iniciar sesión
                  </h1>

                  <p className="mt-3 text-sm leading-6 text-[#75685c]">
                    Ingresa con las credenciales autorizadas para acceder al
                    dashboard de VotaAtacama.
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#75685c]">
                      Correo electrónico
                    </label>

                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9b8a78]" />

                      <Input
                        type="email"
                        placeholder="admin@ejemplo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-14 rounded-2xl border-[#ead7c0] bg-[#fff8ed] pl-12 text-[#241811] placeholder:text-[#9b8a78] focus:border-[#c76b2a]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#75685c]">
                      Contraseña
                    </label>

                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9b8a78]" />

                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-14 rounded-2xl border-[#ead7c0] bg-[#fff8ed] pl-12 text-[#241811] placeholder:text-[#9b8a78] focus:border-[#c76b2a]"
                      />
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={handleLogin}
                    disabled={loading}
                    className="h-12 w-full rounded-full bg-[#c76b2a] text-white hover:bg-[#a95620]"
                  >
                    {loading ? "Ingresando..." : "Entrar al dashboard"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}