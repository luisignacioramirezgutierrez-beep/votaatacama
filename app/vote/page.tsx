"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Globe2,
  MapPin,
  Send,
  Star,
} from "lucide-react";

const destinations = [
  "Bahía Inglesa",
  "Parque Nacional Pan de Azúcar",
  "Nevado Ojos del Salado",
  "Parque El Morado",
  "Laguna Santa Rosa",
];

const translations = {
  es: {
    badge: "Evaluación Turística",
    title: "Califica tu experiencia",
    subtitle: "Tu opinión ayuda a mejorar la experiencia turística en Atacama.",
    step: "Paso",
    of: "de",
    step1Title: "Destino y perfil",
    step2Title: "Experiencia",
    step3Title: "Datos de contacto",
    destination: "Destino turístico",
    segment: "Tipo de usuario",
    rating: "Calificación",
    comment: "Comentario",
    name: "Nombre",
    email: "Correo electrónico",
    namePlaceholder: "Ingresa tu nombre",
    emailPlaceholder: "correo@ejemplo.com",
    commentPlaceholder: "Cuéntanos cómo fue tu experiencia...",
    tourist: "Turista",
    resident: "Residente",
    worker: "Trabajador",
    next: "Siguiente",
    back: "Volver",
    backHome: "Volver al inicio",
    send: "Enviar evaluación",
    sending: "Enviando...",
    validationStep1: "Selecciona destino y tipo de usuario.",
    validationStep2: "Selecciona una calificación.",
    validationStep3: "Completa nombre y correo.",
    error: "Error al guardar voto",
  },
  en: {
    badge: "Tourism Review",
    title: "Rate your experience",
    subtitle: "Your opinion helps improve the tourism experience in Atacama.",
    step: "Step",
    of: "of",
    step1Title: "Destination and profile",
    step2Title: "Experience",
    step3Title: "Contact details",
    destination: "Tourist destination",
    segment: "User type",
    rating: "Rating",
    comment: "Comment",
    name: "Name",
    email: "Email address",
    namePlaceholder: "Enter your name",
    emailPlaceholder: "email@example.com",
    commentPlaceholder: "Tell us about your experience...",
    tourist: "Tourist",
    resident: "Resident",
    worker: "Worker",
    next: "Next",
    back: "Back",
    backHome: "Back to home",
    send: "Submit review",
    sending: "Sending...",
    validationStep1: "Select destination and user type.",
    validationStep2: "Select a rating.",
    validationStep3: "Complete name and email.",
    error: "Error saving vote",
  },
};

export default function VotePage() {
  const router = useRouter();

  const [language, setLanguage] = useState<"es" | "en">("es");
  const [step, setStep] = useState(1);

  const [destination, setDestination] = useState(destinations[0]);
  const [segment, setSegment] = useState("Turista");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const t = translations[language];
  const progressWidth = `${(step / 3) * 100}%`;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const destinationFromUrl = params.get("destination");

    if (destinationFromUrl && destinations.includes(destinationFromUrl)) {
      setDestination(destinationFromUrl);
    }
  }, []);

  const handleLanguageChange = (value: "es" | "en") => {
    setLanguage(value);
    setSegment(value === "es" ? "Turista" : "Tourist");
  };

  const nextStep = () => {
    if (step === 1) {
      if (!destination || !segment) {
        alert(t.validationStep1);
        return;
      }

      setStep(2);
      return;
    }

    if (step === 2) {
      if (rating === 0) {
        alert(t.validationStep2);
        return;
      }

      setStep(3);
    }
  };

  const previousStep = () => {
    if (step === 2) {
      setStep(1);
      return;
    }

    if (step === 3) {
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (!name || !email) {
        alert(t.validationStep3);
        return;
      }

      const { error } = await supabase.from("votes").insert([
        {
          destination,
          segment,
          rating,
          comment,
          name,
          email,
          language,
        },
      ]);

      if (error) {
        console.error("ERROR SUPABASE:", error);
        alert(error.message || t.error);
        return;
      }

      setStep(1);
      setDestination(destinations[0]);
      setSegment(language === "es" ? "Turista" : "Tourist");
      setRating(0);
      setComment("");
      setName("");
      setEmail("");

      router.push("/success");
    } catch (error) {
      console.error(error);
      alert(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8efe2] text-[#241811]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Volcano%20Ojos%20del%20Salado%20%284320899968%29.jpg"
            alt="Paisaje de Atacama"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#160d08]/90 via-[#3b2416]/75 to-[#c76b2a]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8efe2] via-[#f8efe2]/20 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 py-7 md:px-6 md:py-12">
          <div className="mb-8 flex items-center justify-between gap-3 md:mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white backdrop-blur transition hover:bg-white/25 md:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.backHome}
            </Link>

            <div className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-white backdrop-blur">
              <Globe2 className="h-4 w-4 text-orange-300" />

              <select
                value={language}
                onChange={(e) =>
                  handleLanguageChange(e.target.value as "es" | "en")
                }
                className="bg-transparent text-xs font-medium outline-none md:text-sm"
              >
                <option className="text-black" value="es">
                  Español
                </option>

                <option className="text-black" value="en">
                  English
                </option>
              </select>
            </div>
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-medium text-white backdrop-blur md:text-sm">
              <MapPin className="h-4 w-4 text-orange-300" />
              {t.badge}
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              {t.title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-orange-50 md:mt-5 md:text-lg md:leading-8">
              {t.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-8 max-w-4xl px-5 pb-16 md:-mt-10 md:px-6 md:pb-20">
        <Card className="overflow-hidden border-[#ead7c0] bg-white shadow-2xl">
          <CardContent className="p-5 md:p-9">
            <div className="mb-7 md:mb-8">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c76b2a] md:text-sm">
                    {t.step} {step} {t.of} 3
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-[#241811] md:text-4xl">
                    {step === 1 && t.step1Title}
                    {step === 2 && t.step2Title}
                    {step === 3 && t.step3Title}
                  </h2>
                </div>

                <div className="hidden rounded-full bg-[#f8efe2] px-4 py-2 text-sm font-semibold text-[#8f4318] md:block">
                  {Math.round((step / 3) * 100)}%
                </div>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-[#ead7c0]">
                <div
                  className="h-full rounded-full bg-[#c76b2a] transition-all duration-300"
                  style={{ width: progressWidth }}
                />
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-5 md:space-y-6">
                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#75685c]">
                    {t.destination}
                  </label>

                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded-2xl border border-[#ead7c0] bg-[#fff8ed] px-4 py-4 text-[#241811] outline-none transition focus:border-[#c76b2a]"
                  >
                    {destinations.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#75685c]">
                    {t.segment}
                  </label>

                  <select
                    value={segment}
                    onChange={(e) => setSegment(e.target.value)}
                    className="w-full rounded-2xl border border-[#ead7c0] bg-[#fff8ed] px-4 py-4 text-[#241811] outline-none transition focus:border-[#c76b2a]"
                  >
                    <option value={language === "es" ? "Turista" : "Tourist"}>
                      {t.tourist}
                    </option>

                    <option value={language === "es" ? "Residente" : "Resident"}>
                      {t.resident}
                    </option>

                    <option value={language === "es" ? "Trabajador" : "Worker"}>
                      {t.worker}
                    </option>
                  </select>
                </div>

                <div className="rounded-3xl bg-[#f8efe2] p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="mt-1 h-5 w-5 text-[#c76b2a]" />

                    <p className="text-sm leading-6 text-[#75685c]">
                      La evaluación toma menos de un minuto y ayuda a generar
                      datos útiles para mejorar la gestión turística.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 md:space-y-7">
                <div>
                  <label className="mb-4 block text-sm font-semibold text-[#75685c]">
                    {t.rating}
                  </label>

                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="flex h-14 items-center justify-center rounded-2xl border border-[#ead7c0] bg-[#fff8ed] transition hover:-translate-y-1 hover:shadow-md md:h-20"
                      >
                        <Star
                          className={`h-7 w-7 md:h-10 md:w-10 ${
                            rating >= star
                              ? "fill-[#c76b2a] text-[#c76b2a]"
                              : "text-[#d8c3aa]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#75685c]">
                    {t.comment}
                  </label>

                  <Textarea
                    placeholder={t.commentPlaceholder}
                    className="min-h-[135px] rounded-2xl border-[#ead7c0] bg-[#fff8ed] text-[#241811] placeholder:text-[#9b8a78] focus:border-[#c76b2a] md:min-h-[150px]"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5 md:space-y-6">
                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#75685c]">
                    {t.name}
                  </label>

                  <Input
                    placeholder={t.namePlaceholder}
                    className="h-14 rounded-2xl border-[#ead7c0] bg-[#fff8ed] text-[#241811] placeholder:text-[#9b8a78] focus:border-[#c76b2a]"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#75685c]">
                    {t.email}
                  </label>

                  <Input
                    type="email"
                    placeholder={t.emailPlaceholder}
                    className="h-14 rounded-2xl border-[#ead7c0] bg-[#fff8ed] text-[#241811] placeholder:text-[#9b8a78] focus:border-[#c76b2a]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="rounded-3xl border border-[#ead7c0] bg-[#f8efe2] p-5">
                  <p className="text-sm leading-6 text-[#75685c]">
                    Tus datos se utilizan únicamente para registrar la evaluación
                    dentro del sistema del MVP.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-8 grid grid-cols-2 gap-3">
              {step > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={previousStep}
                  className="h-12 rounded-full border-[#c76b2a]/30 bg-white text-[#8f4318] hover:bg-[#fff4e8] md:h-13"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  {t.back}
                </Button>
              ) : (
                <div />
              )}

              {step < 3 && (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="h-12 rounded-full bg-[#c76b2a] text-white hover:bg-[#a95620] md:h-13"
                >
                  {t.next}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              )}

              {step === 3 && (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="h-12 rounded-full bg-[#c76b2a] text-white hover:bg-[#a95620] md:h-13"
                >
                  <Send className="mr-2 h-5 w-5" />
                  {loading ? t.sending : t.send}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}