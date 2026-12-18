import { FIRMA_ADRESSE } from "@shared/firma";
import { Award, Users, Clock, Shield, MapPin, Mail, CheckCircle, Hammer, Building, Star, ThumbsUp, Heart, Zap, Target, FileText, Home, Calendar, BadgeCheck, Trophy, Handshake, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Weiterlesen from "@/components/Weiterlesen";
import FloatingCallButton from "@/components/FloatingCallButton";
import BackButton from "@/components/BackButton";
import { useSEO } from "@/hooks/useSEO";
import Breadcrumb, { SERVICE_BREADCRUMBS } from "@/components/Breadcrumb";
import { mainPagesKeywords } from "@/content/mainPages";
import KiBildHinweis from "@/components/KiBildHinweis";

const PHONE_NUMBER = "+49 89 381684766";
const pageData = mainPagesKeywords["ueber-uns"];

const trustPoints = [
  {
    icon: Users,
    title: "Partnernetzwerk aus Fachfirmen",
    description: "Jedes Gewerk führt eine Fachfirma aus unserem Partnernetzwerk aus – koordiniert aus einer Hand.",
    highlight: "Fachfirma je Gewerk"
  },
  {
    icon: Clock,
    title: "Zuverlässige Terminplanung",
    description: "Wir stimmen die Gewerke untereinander ab, damit Ihre Sanierung ohne Leerlauf zwischen den Terminen abläuft.",
    highlight: "Termine im Blick"
  },
  {
    icon: Shield,
    title: "Verbindliches Angebot nach Besichtigung",
    description: "Nach der Besichtigung erhalten Sie von Renodex ein verbindliches Angebot. Bei mehreren Gewerken bekommen Sie alles als Gesamtpaket zu einem verbindlichen Gesamtpreis.",
    highlight: "Transparente Preise"
  },
  {
    icon: Heart,
    title: "Ein Ansprechpartner für alle Gewerke",
    description: "Sie sprechen mit einer Stelle – nicht mit Sanitär-, Elektro- und Malerbetrieb einzeln.",
    highlight: "Aus einer Hand"
  },
];

const whyChooseUs = [
  "Ein Ansprechpartner für Sanierung, Renovierung und alle Einzelgewerke",
  "Digitale Anfrage mit Fotos, danach Besichtigung",
  "Verbindliches Angebot nach Besichtigung, auch als Gesamtpaket",
  "Meisterpflichtige Gewerke durch eingetragene Fachfirmen",
  "Saubere Baustelle – koordiniert über den gesamten Ablauf",
  "München und Umgebung im Umkreis von 5 km",
];

const services = [
  "Komplettsanierung von Haus und Wohnung",
  "Badsanierung und Bodenverlegung",
  "Elektroinstallation und Sanitär",
  "Heizung und Wärmepumpe",
  "Photovoltaik",
  "Malerarbeiten und Fassade",
];

export default function UeberUns() {
  useSEO({
    title: pageData.metaTitle,
    description: pageData.metaDescription,
    canonical: "https://renodex.de/ueber-uns",
    keywords: `${pageData.mainKeyword}, ${pageData.secondaryKeywords.slice(0, 15).join(", ")}`,
    geoRegion: "DE-BY",
    geoPlacename: "München"
  });

  return (
    <div className="min-h-screen bg-background" data-testid="page-ueber-uns">
      <Header phoneNumber={PHONE_NUMBER} />

      <main>
        {/* Hero Section - einheitliches Unterseiten-Muster wie leistungen/thema.tsx, kein Foto (kein verifiziertes Renodex-Bildmaterial vorhanden) */}
        <section
          className="relative bg-zinc-900 py-10 md:py-14 bg-cover bg-center"
          style={{ backgroundImage: `linear-gradient(rgba(24,24,27,0.88), rgba(24,24,27,0.94)), url(/images/optimized/handwerker-abstimmung-baustelle.webp)` }}
        >
          <KiBildHinweis />
          <div className="max-w-7xl mx-auto px-4">
            <Breadcrumb items={SERVICE_BREADCRUMBS["/ueber-uns"]} className="mb-4 text-white/60" dark />
            <h1 id="hero-h1-ueber-uns" className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Renodex – Sanierungsexperte und Partnernetzwerk für Komplettsanierung in München
            </h1>
            <p className="text-lg text-white/85 leading-relaxed max-w-2xl">
              Renodex ist Ihr Ansprechpartner für die Komplettsanierung von Haus und Wohnung in München und Umgebung. Alle meisterpflichtigen Gewerke führen eingetragene Fachfirmen aus. Renodex übernimmt die Koordination.
            </p>
            <div className="mt-8">
              <a href="mailto:info@renodex.de" data-testid="link-email-ueber-uns">
                <Button size="lg" className="btn-glanz gap-2">
                  <Mail className="w-5 h-5" />
                  Jetzt per E-Mail anfragen
                </Button>
              </a>
            </div>
          </div>
        </section>

        <BackButton />

        {/* About Section - Kompakt */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <div>
                <h2 className="text-2xl font-bold mb-6">
                  Eine Sanierung, viele Gewerke – wer wir sind
                </h2>
                <p className="text-muted-foreground mb-4">
                  Als <strong>Partnernetzwerk in München</strong> kennen wir die Frustration vieler Hausbesitzer:
                  Für eine Sanierung braucht es Sanitär-, Elektro-, Heizungs- und Malerbetrieb – jeder mit eigenem
                  Termin, eigenem Angebot, eigener Zusage. Bei Renodex ist das anders.
                </p>
                <p className="text-muted-foreground mb-4">
                  Als <strong>Partnernetzwerk</strong> koordinieren wir Fachfirmen für Ihre
                  <strong> Komplettsanierung von Haus und Wohnung</strong> – Sie sprechen mit einer Stelle,
                  nicht mit vier Gewerken einzeln.
                </p>
                <p className="text-muted-foreground mb-6">
                  Unser Versprechen: kaufmännische Koordination und handwerkliche Qualität aus einer Hand,
                  damit Ihre Sanierung ohne Leerlauf zwischen den Terminen abläuft.
                </p>
              </div>
              <div className="space-y-4">
                <div className="bg-card border rounded-md p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Building className="w-5 h-5 text-marine" />
                    Renodex – Unternehmensdaten
                  </h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                      <span><strong>Renodex</strong> – Partnernetzwerk in München</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                      <span><strong>Ausführung:</strong> Partnernetzwerk aus Fachfirmen</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-marine mt-0.5 shrink-0" />
                      <span><strong>Einzugsgebiet:</strong> München und Umgebung im Umkreis von 5 km</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-marine mt-0.5 shrink-0" />
                      <span><strong>Standort:</strong> {FIRMA_ADRESSE}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Mail className="w-4 h-4 text-marine mt-0.5 shrink-0" />
                      <a aria-label="E-Mail an Renodex" href="mailto:info@renodex.de" className="inline-flex items-center min-h-11 hover:text-primary transition-colors">
                        info@renodex.de
                      </a>
                    </li>
                  </ul>
                </div>
                <a href="/#kontakt" className="block">
                  <Button className="w-full gap-2" size="lg" data-testid="button-contact-inline">
                    <Zap className="w-4 h-4" />
                    Kostenlose Beratung anfragen
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Points Section - Kompakt */}
        <section className="bg-muted/30 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold mb-2">Was Renodex als Partnernetzwerk auszeichnet</h2>
              <p className="text-muted-foreground text-sm">
                Koordinierte Sanierung aus einer Hand – ohne Kompromisse bei der Qualität.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {trustPoints.map((point, index) => (
                <Card key={index} className="relative overflow-visible" data-testid={`trust-${index}`}>
                  <div className="absolute -top-2 left-3">
                    <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-0.5 rounded">
                      {point.highlight}
                    </span>
                  </div>
                  <CardContent className="pt-6 pb-4 px-4">
                    <div className="w-10 h-10 rounded-full bg-tiefblau/10 flex items-center justify-center mb-3">
                      <point.icon className="w-5 h-5 text-marine" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1">{point.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{point.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Longtail SEO Text Section - Kompakt, Zielgruppe 35-60, gehobener Mittelstand, Familie/Paar */}
        <section className="bg-tiefblau/5 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-center">
              Warum Familien und Paare in München auf Renodex setzen
            </h2>

            <div className="prose prose-sm prose-zinc dark:prose-invert max-w-none space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Suchen Sie einen verlässlichen Partner für die <strong>Komplettsanierung Ihres Hauses oder Ihrer Wohnung</strong>?
                Renodex ist Ihr <strong>Partnernetzwerk in München</strong> für Sanierung.
                Was uns auszeichnet: Wir koordinieren Sanitär, Heizung, Elektro, Wärmepumpe, Photovoltaik und weitere Gewerke
                aus einer Hand – damit Sie nicht selbst zum Bauleiter werden müssen.
              </p>

              <div className="bg-card border rounded-md p-4">
                <h3 className="text-base font-bold mb-2 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-marine" />
                  Was bedeutet Sanierung aus einer Hand konkret?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Statt für jedes Gewerk selbst einen Handwerker zu suchen und Termine zu koordinieren, übernimmt Renodex
                  die Abstimmung zwischen den Partnerfirmen. Sie haben einen Ansprechpartner für die gesamte Sanierung –
                  von der Erstberatung bis zur Abnahme.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Für Familien und Paare, die berufstätig sind und wenig Zeit für die Koordination mehrerer Handwerker haben,
                  ist das der entscheidende Unterschied: Eine Sanierung, ein Ansprechpartner, ein Zeitplan.
                </p>
              </div>

              <div className="bg-card border rounded-md p-4">
                <h3 className="text-base font-bold mb-2 flex items-center gap-2">
                  <Handshake className="w-4 h-4 text-marine" />
                  Was bedeutet ein verbindliches Angebot nach Besichtigung?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Sie schicken uns zuerst Angaben und Fotos. Nach der Besichtigung erstellt Renodex ein verbindliches Angebot
                  für Ihr Vorhaben. Betrifft es mehrere Gewerke, erhalten Sie alles als Gesamtpaket zu einem verbindlichen Gesamtpreis.
                  Ändert sich der Umfang während der Ausführung, stimmen wir das vorher mit Ihnen ab.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Den Vertrag über die Bauleistung schließen Sie wahlweise mit Renodex, auch als Gesamtpaket zu einem
                  Angebotspreis, oder direkt mit der ausführenden Fachfirma. Renodex koordiniert in beiden Fällen. Die
                  gesetzliche Gewährleistung besteht gegenüber Ihrem Vertragspartner. Tritt nach der Fertigstellung
                  ein Mangel auf, stimmen wir die Nachbesserung mit der Fachfirma ab.
                </p>
              </div>

              <div className="bg-card border rounded-md p-4">
                <h3 className="text-base font-bold mb-2 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-marine" />
                  Welche Vorteile hat ein Partnernetzwerk gegenüber einem einzelnen Betrieb?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Ein einzelner Handwerksbetrieb deckt meist nur ein Gewerk ab. Renodex bündelt Fachfirmen
                  für Sanitär, Heizung, Elektro, Wärmepumpe, Photovoltaik, Bodenverlegung, Malerarbeiten und weitere
                  Gewerke – Sie profitieren von der Fachkompetenz jeder einzelnen Partnerfirma, ohne selbst mehrere
                  Betriebe koordinieren zu müssen.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Alle meisterpflichtigen Gewerke führen eingetragene Fachfirmen aus. So haben Sie bei jedem Gewerk
                  einen Fachbetrieb – koordiniert unter einem Ansprechpartner.
                </p>
              </div>

              <div className="bg-card border rounded-md p-6">
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-marine" />
                  Wo ist Renodex für Sie erreichbar?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Unser Einzugsgebiet umfasst München und die Umgebung im Umkreis von 5 km – von den Münchner
                  Stadtteilen bis ins nähere Umland. Kontaktieren Sie uns digital über das Formular oder rufen Sie an,
                  um Ihr Sanierungsvorhaben zu besprechen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-4">Warum Kunden zu Renodex wechseln</h2>
                <p className="text-muted-foreground mb-6">
                  Viele unserer Kunden hatten vorher den Aufwand, mehrere Handwerker selbst zu koordinieren.
                  Bei Renodex finden sie:
                </p>
                <ul className="space-y-3">
                  {whyChooseUs.map((reason, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center shrink-0">
                        <ThumbsUp className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-sm">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="bg-card border rounded-md p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Hammer className="w-5 h-5 text-marine" />
                    Leistungen im Überblick
                  </h3>
                  <ul className="grid grid-cols-1 gap-2">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-marine shrink-0" />
                        {service}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-muted-foreground">
                      <strong>Einsatzgebiet:</strong> München und Umgebung im Umkreis von 5 km
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEO Keywords Section */}
        <section className="bg-muted/30 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h4 className="text-sm font-semibold text-muted-foreground mb-3 text-center">
              {pageData.mainKeyword}
            </h4>
            <div className="flex flex-wrap gap-2 justify-center">
              {pageData.secondaryKeywords.map((keyword, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {keyword}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Links */}
        <section className="bg-muted/20 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl font-bold mb-6 text-center">Mehr über Renodex</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/leistungen">
                <Card className="hover-elevate cursor-pointer h-full">
                  <CardContent className="p-4 flex items-start gap-3">
                    <Target className="w-5 h-5 text-marine shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-sm">Komplettsanierung München</h3>
                      <p className="text-xs text-muted-foreground mt-1">Alle Leistungen im Überblick</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/faq">
                <Card className="hover-elevate cursor-pointer h-full">
                  <CardContent className="p-4 flex items-start gap-3">
                    <FileText className="w-5 h-5 text-marine shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-sm">Preise & Ablauf</h3>
                      <p className="text-xs text-muted-foreground mt-1">Verbindliches Angebot nach Besichtigung</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/kontakt">
                <Card className="hover-elevate cursor-pointer h-full">
                  <CardContent className="p-4 flex items-start gap-3">
                    <Mail className="w-5 h-5 text-marine shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-sm">Renodex Kontakt</h3>
                      <p className="text-xs text-muted-foreground mt-1">Kostenlose Beratung</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        <Weiterlesen seite="/ueber-uns" />
      </main>

      <Footer phoneNumber={PHONE_NUMBER} />
      <FloatingCallButton phoneNumber={PHONE_NUMBER} />
    </div>
  );
}
