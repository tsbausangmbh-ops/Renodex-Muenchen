import { useEffect, useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import KvRechner from "@/components/KvRechner";
import FAQSection from "@/components/FAQSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Weiterlesen from "@/components/Weiterlesen";
import FloatingCallButton from "@/components/FloatingCallButton";
import { StartLage, StartLeistungen, StartAblauf, StartVertrauen } from "@/components/StartTrichter";
import { mainPagesKeywords } from "@/content/mainPages";

const PHONE_NUMBER = "+49 89 381684766";
const pageData = mainPagesKeywords.home;

export default function Home() {
  useSEO({
    title: pageData.metaTitle,
    description: pageData.metaDescription,
    canonical: "https://renodex.de/",
    keywords: `${pageData.mainKeyword}, ${pageData.secondaryKeywords.slice(0, 15).join(", ")}`,
    geoRegion: "DE-BY",
    geoPlacename: "München"
  });

  // Anfrage-Sektion: Formular (Standard) oder KV-Rechner (#kv-rechner). Beide bleiben geladen, Eingaben gehen nicht verloren.
  const [weg, setWeg] = useState<"anfrage" | "rechner">("anfrage");
  const [betreff, setBetreff] = useState<string>();

  const scrollToContact = () => {
    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
  };

  const anfragen = (thema?: string) => {
    if (thema) setBetreff(thema);
    setWeg("anfrage");
    scrollToContact();
  };

  useEffect(() => {
    // Drei Farben nur auf der Startseite (index.css, body.start-3f), auch für Chat-Reiter und Dialoge
    document.body.classList.add("start-3f");
    return () => document.body.classList.remove("start-3f");
  }, []);

  useEffect(() => {
    const zumAnker = () => {
      const anker = window.location.hash;
      if (!["#kontakt", "#sanierungscheck", "#kv-rechner"].includes(anker)) return;
      setWeg(anker === "#kv-rechner" ? "rechner" : "anfrage");
      setTimeout(scrollToContact, 100);
    };
    zumAnker();
    window.addEventListener("hashchange", zumAnker);
    return () => window.removeEventListener("hashchange", zumAnker);
  }, []);

  const reiter = (wert: "anfrage" | "rechner", text: string) => (
    <button
      type="button"
      aria-pressed={weg === wert}
      onClick={() => setWeg(wert)}
      className={`min-h-11 rounded-md px-4 py-2 text-sm font-bold border-2 ${weg === wert ? "bg-primary border-primary text-white" : "border-white/40 text-white"}`}
      data-testid={`button-weg-${wert}`}
    >
      {text}
    </button>
  );

  return (
    <div className="min-h-screen bg-background" data-testid="page-home">
      <Header phoneNumber={PHONE_NUMBER} />

      <main>
        {/* 7 Sektionen: Nutzen, Lage, Leistungswahl, Ablauf, Vertrauen, FAQ, Anfrage */}
        <HeroSection phoneNumber={PHONE_NUMBER} onRequestQuote={() => anfragen()} />
        <StartLage onAnfragen={anfragen} />
        <StartLeistungen onAnfragen={anfragen} />
        <StartAblauf onAnfragen={anfragen} />
        <StartVertrauen />
        <FAQSection>
          <Weiterlesen seite="/" eingebettet />
        </FAQSection>
        <section className="bg-zinc-900 anthrazit-glanz py-12 md:py-16" id="kontakt" data-testid="section-anfrage">
          <span id="sanierungscheck" />
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col sm:flex-row justify-center gap-3 mb-8">
              {reiter("anfrage", "Problem schildern")}
              {reiter("rechner", "Kosten vorab berechnen")}
            </div>
          </div>
          <div hidden={weg !== "anfrage"}>
            <ContactForm phoneNumber={PHONE_NUMBER} eingebettet vorgabeBetreff={betreff} />
          </div>
          <div hidden={weg !== "rechner"}>
            <KvRechner />
          </div>
        </section>
      </main>

      <Footer phoneNumber={PHONE_NUMBER} ohneTelefon />
      <FloatingCallButton phoneNumber={PHONE_NUMBER} />
    </div>
  );
}
