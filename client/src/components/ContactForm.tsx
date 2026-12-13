import { useState, useRef, useEffect } from "react";
import { Check, User, Mail, Camera, Upload, X, FileText, Loader2, Video, Mic, Calendar, ShieldCheck } from "lucide-react";
import { AddressAutocomplete } from "@/components/AddressAutocomplete";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import KundenartFelder from "@/components/KundenartFelder";
import DatenschutzKiHaken, { KI_HAKEN_FEHLT } from "@/components/DatenschutzKiHaken";
import { useToast } from "@/hooks/use-toast";
import { CalendarWidget } from "@/components/CalendarWidget";
import { queryClient } from "@/lib/queryClient";
import { pruefeAnfragePflicht, ANREDEN, type AnfragePflichtFeld } from "@shared/anfrage";
import { pflichtfeldHinweis } from "@/lib/pflichtfeldHinweis";
import { KUNDENART_LEER, KUNDENART_TEXT, mitAnsprechpartner, pruefeKundenart, type Kundenart, type KundenartDaten } from "@shared/kundenart";

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  dataUrl: string;
}

interface FormData extends KundenartDaten {
  subject: string;
  message: string;
  uploadedFiles: UploadedFile[];
  terminWunsch: string;
  inspektionTermin: string;
  inspektionTerminFormatted: string;
  anrede: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  postalCode: string;
  city: string;
  objektAddress: string;
  objektPostalCode: string;
  objektCity: string;
}

// Ziel 2955 (13.12.2026, Betreiber): die Anfrage läuft in 5 Schritten. Alle Schritte bleiben im
// Dokument und werden nur ausgeblendet, so bleiben Eingaben, Dateien und Kalender beim Zurückgehen erhalten.
const SCHRITTE = ["Vorhaben", "Unterlagen", "Termin", "Kontakt", "Absenden"];

interface ContactFormProps {
  phoneNumber: string;
  /** Startseite: innerhalb der Anfrage-Sektion, ohne eigene <section> und ohne eigene id. */
  eingebettet?: boolean;
  /** Betreff aus der Leistungswahl der Startseite. */
  vorgabeBetreff?: string;
}

export default function ContactForm({ phoneNumber, eingebettet = false, vorgabeBetreff }: ContactFormProps) {
  const Huelle = (eingebettet ? "div" : "section") as "section";
  const [formData, setFormData] = useState<FormData>({
    subject: "",
    message: "",
    uploadedFiles: [],
    terminWunsch: "",
    inspektionTermin: "",
    inspektionTerminFormatted: "",
    anrede: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    postalCode: "",
    city: "",
    objektAddress: "",
    objektPostalCode: "",
    objektCity: "",
    ...KUNDENART_LEER,
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const bereichRef = useRef<HTMLElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [datenschutzAkzeptiert, setDatenschutzAkzeptiert] = useState(false);
  // Spam-/Bot-Schutz: verstecktes Feld, das nur automatisierte Ausfueller finden und
  // befuellen (echte Nutzer sehen es nie), plus Mindest-Ausfuellzeit ab Seitenaufruf --
  // beide Werte gehen unauffaellig im normalen Formular-Body mit (Muster aus
  // 089-Sanierer/upload-funnel-sektion.tsx uebernommen, kein neuer Weg).
  const [website, setWebsite] = useState("");
  const geoeffnetUm = useRef(Date.now());
  useEffect(() => { geoeffnetUm.current = Date.now(); }, []);
  const { toast } = useToast();

  useEffect(() => {
    if (vorgabeBetreff) setFormData(prev => ({ ...prev, subject: vorgabeBetreff }));
  }, [vorgabeBetreff]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // 03.10.2026 (Anweisung 107): Pflichtangaben wie am Server (shared/anfrage.ts). Die
  // Meldung steht am Feld, sobald einmal abgeschickt wurde.
  const [schritt, setSchritt] = useState(1);
  const [fehlerSchritte, setFehlerSchritte] = useState<number[]>([]);
  const fehlerZeigen = fehlerSchritte.includes(schritt);
  const fortschrittRef = useRef<HTMLDivElement>(null);
  const pflichtFehler = pruefeAnfragePflicht(formData);
  // Anweisung 402 / Nr. 1303: Felder je Kundenart (Ansprechpartner mit E-Mail und Telefon Pflicht)
  const kundenartFehler = pruefeKundenart(formData);
  const feldFehler = (feld: AnfragePflichtFeld) =>
    fehlerZeigen && pflichtFehler[feld] ? (
      <p className="text-xs text-destructive mt-1" role="alert" data-testid={`fehler-${feld}`}>{pflichtFehler[feld]}</p>
    ) : null;

  const terminOffen = formData.terminWunsch === "kalender" && formData.inspektionTermin === "";

  const schrittHatFehler = (nr: number) => {
    if (nr === 1) return !!pflichtFehler.subject;
    if (nr === 3) return terminOffen || Object.keys(kundenartFehler).length > 0;
    if (nr === 4) return Object.keys(pflichtFehler).some((feld) => feld !== "subject");
    return false;
  };

  const geheZu = (nr: number) => {
    setSchritt(nr);
    window.setTimeout(() => {
      fortschrittRef.current?.focus({ preventScroll: true });
      fortschrittRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const fehlerMerken = (nr: number) => {
    setFehlerSchritte((alt) => (alt.includes(nr) ? alt : [...alt, nr]));
    pflichtfeldHinweis(toast, bereichRef.current);
  };

  const weiter = () => {
    if (schrittHatFehler(schritt)) {
      fehlerMerken(schritt);
      return;
    }
    geheZu(schritt + 1);
  };

  const canSubmit = () => {
    if (!datenschutzAkzeptiert) return false;
    if (formData.terminWunsch === "kalender" && formData.inspektionTermin === "") return false;
    return true;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const maxFiles = 5;
    const maxSize = 10 * 1024 * 1024;

    if (formData.uploadedFiles.length + files.length > maxFiles) {
      toast({
        title: "Zu viele Dateien",
        description: `Maximal ${maxFiles} Dateien erlaubt.`,
        variant: "destructive"
      });
      return;
    }

    Array.from(files).forEach(file => {
      if (file.size > maxSize) {
        toast({
          title: "Datei zu groß",
          description: `${file.name} ist größer als 10 MB.`,
          variant: "destructive"
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        setFormData(prev => ({
          ...prev,
          uploadedFiles: [...prev.uploadedFiles, {
            name: file.name,
            size: file.size,
            type: file.type,
            dataUrl: reader.result as string
          }]
        }));
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    if (audioInputRef.current) {
      audioInputRef.current.value = "";
    }
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      uploadedFiles: prev.uploadedFiles.filter((_, i) => i !== index)
    }));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const handleSubmit = async () => {
    const offen = [1, 3, 4].find(schrittHatFehler);
    if (offen) {
      setSchritt(offen);
      fehlerMerken(offen);
      return;
    }
    if (!datenschutzAkzeptiert) {
      toast({ title: "Zustimmung fehlt", description: KI_HAKEN_FEHLT, variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const submitData = {
        ...formData,
        // 12.09.2026: hier wurden die Bytes verworfen -- der Kunde sah sein Foto als
        // Vorschau, es ging nur {name, size, type} raus. accept schliesst Video und
        // Audio ein: auch eine aufgenommene Sprachnachricht verschwand.
        uploadedFiles: formData.uploadedFiles.map(f => ({ name: f.name, size: f.size, type: f.type, dataUrl: f.dataUrl })),
        website,
        formOpenedAt: geoeffnetUm.current,
        seite: window.location.href,
        // Anweisung 400: der Pflicht-Haken schließt die KI-Einwilligung ein
        kiEinwilligung: datenschutzAkzeptiert,
      };
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        toast({
          title: "Anfrage gesendet",
          description: "Wir melden uns per E-Mail bei Ihnen.",
        });
      } else if (result.code === "termin_belegt") {
        // 856: das gewählte Zeitfenster wurde inzwischen auf einer Seite der Gruppe gebucht.
        // Auswahl leeren, Termine neu laden, alle übrigen Angaben bleiben stehen.
        setFormData(prev => ({ ...prev, inspektionTermin: "", inspektionTerminFormatted: "" }));
        queryClient.invalidateQueries({ queryKey: ["/api/calendar/next-slots"] });
        geheZu(3);
        toast({
          title: "Termin vergeben",
          description: result.message || "Dieser Termin wurde gerade vergeben. Bitte wählen Sie ein anderes Zeitfenster.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Fehler",
          description: result.message || "Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Submit error:", error);
      toast({
        title: "Fehler",
        description: "Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const zusammenfassung: [string, string][] = ([
    ["Betreff", formData.subject],
    ["Beschreibung", formData.message],
    ["Dateien", formData.uploadedFiles.map((f) => f.name).join(", ")],
    ["Termin", formData.terminWunsch === "kalender" ? formData.inspektionTerminFormatted : formData.terminWunsch === "email" ? "Termin später per E-Mail klären" : ""],
    ["Sie fragen an als", KUNDENART_TEXT[formData.kundenart as Kundenart] ?? ""],
    ...(mitAnsprechpartner(formData.kundenart)
      ? [
          [formData.kundenart === "Hausverwaltung" ? "Name der Hausverwaltung" : "Firma", formData.company],
          ["Ansprechpartner", formData.ansprechpartner],
          ["Abteilung", formData.kundenart === "Firma" ? formData.abteilung : ""],
          ["E-Mail des Ansprechpartners", formData.ansprechpartnerEmail],
          ["Telefon des Ansprechpartners", formData.ansprechpartnerTelefon],
          ["Rechnungsempfänger", formData.rechnungsempfaenger],
          ["Bestell- oder Kostenstellennummer", formData.kundenart === "Firma" ? formData.kostenstelle : ""],
          ["Auftrags- oder Vorgangsnummer", formData.kundenart === "Hausverwaltung" ? formData.vorgangsnummer : ""],
          ["Objektnummer oder Bezeichnung", formData.kundenart === "Hausverwaltung" ? formData.objektnummer : ""],
          ["Zugang vor Ort", formData.kundenart === "Hausverwaltung" ? formData.zugang : ""],
        ]
      : []),
    ["Name", [formData.anrede === "Keine Angabe" ? "" : formData.anrede, formData.firstName, formData.lastName].filter(Boolean).join(" ")],
    ["Telefon", formData.phone],
    ["E-Mail", formData.email],
    ["Adresse", [formData.address, `${formData.postalCode} ${formData.city}`.trim()].filter(Boolean).join(", ")],
    ["Bauvorhaben-Adresse", [formData.objektAddress, `${formData.objektPostalCode} ${formData.objektCity}`.trim()].filter(Boolean).join(", ")],
  ] as [string, string][]).filter(([, wert]) => wert.trim() !== "");

  if (isSubmitted) {
    return (
      <Huelle className={eingebettet ? "" : "bg-zinc-900 py-12 md:py-16"} id={eingebettet ? undefined : "kontakt"} data-testid="section-contact">
        <div className="max-w-7xl mx-auto px-4">
          <Card className="border-green-500/30 bg-green-50/50 dark:bg-green-950/20">
            <CardContent className="p-8 text-center">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Check className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-2 text-green-700 dark:text-green-400">E-Mail erfolgreich versendet!</h2>
              <p className="text-lg font-medium mb-4">Ihre Anfrage wurde an uns übermittelt.</p>
              <p className="text-muted-foreground mb-6">
                Vielen Dank, <span className="font-semibold">{formData.firstName} {formData.lastName}</span>! Wir melden uns per E-Mail bei Ihnen.
              </p>
              <div className="bg-background/80 rounded-md p-4 mb-6 text-sm text-muted-foreground">
                <Mail className="w-5 h-5 inline-block mr-2 text-marine" />
                Eine Kopie Ihrer Anfrage wurde an unser Team gesendet.
              </div>
              <Button variant="outline" onClick={() => { setIsSubmitted(false); setSchritt(1); setFehlerSchritte([]); setDatenschutzAkzeptiert(false); setFormData({ subject: "", message: "", uploadedFiles: [], terminWunsch: "", inspektionTermin: "", inspektionTerminFormatted: "", anrede: "", firstName: "", lastName: "", phone: "", email: "", address: "", postalCode: "", city: "", objektAddress: "", objektPostalCode: "", objektCity: "", ...KUNDENART_LEER }); }} data-testid="button-new-request">
                Neue Anfrage starten
              </Button>
            </CardContent>
          </Card>
        </div>
      </Huelle>
    );
  }

  return (
    <Huelle ref={bereichRef} className={eingebettet ? "" : "bg-zinc-900 py-12 md:py-16"} id={eingebettet ? undefined : "kontakt"} data-testid="section-contact">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-white">Digitale Erstberatung anfragen</h2>
          <p className="text-white/70">Kontaktdaten, kurze Beschreibung und optional Foto/Video. Die Rückmeldung kommt per E-Mail.</p>
        </div>

        <div className="flex items-start gap-3 mb-6 p-4 bg-white/5 border border-white/10 rounded-md" data-testid="hinweis-meisterbetrieb-formular">
          <ShieldCheck className="w-5 h-5 text-marine flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-white/70 text-sm leading-relaxed">
            Renodex übernimmt für Sie Koordination, Verwaltung und Bauleitung Ihres Vorhabens. Die handwerkliche Ausführung übernimmt eine eingetragene Fachfirma aus unserem Partnernetzwerk. Den Vertrag über die Bauleistung schließen Sie wahlweise mit Renodex, auch als Gesamtpaket zu einem verbindlichen Gesamtpreis, oder direkt mit der ausführenden Fachfirma. Renodex koordiniert in beiden Fällen.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6 p-4 bg-primary rounded-md">
          <span className="text-sm text-white font-medium">Oder schreiben Sie uns direkt:</span>
          <a
            href="mailto:info@renodex.de?subject=Anfrage%20von%20renodex.de"
            className="inline-flex items-center gap-2 min-h-11 text-white font-bold"
            data-testid="link-direct-email"
          >
            <Mail className="w-4 h-4" />
            info@renodex.de
          </a>
        </div>

        <Card>
          <CardContent className="p-6 md:p-8 space-y-6" role="form" aria-label="Anfrageformular" data-testid="form-kontakt">

            <div ref={fortschrittRef} tabIndex={-1} className="scroll-mt-24 focus:outline-none" data-testid="fortschritt">
              <p className="text-sm font-semibold mb-2" aria-live="polite">Schritt {schritt} von {SCHRITTE.length}: {SCHRITTE[schritt - 1]}</p>
              <ol className="grid grid-cols-5 gap-2">
                {SCHRITTE.map((name, i) => (
                  <li key={name} aria-current={i + 1 === schritt ? "step" : undefined}>
                    <span className={`block h-2 rounded-full ${i < schritt ? "bg-primary" : "bg-border"}`} />
                    <span className={`hidden sm:block mt-1 text-xs ${i + 1 === schritt ? "font-semibold" : "text-muted-foreground"}`}>{name}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-6" hidden={schritt !== 1} data-testid="schritt-1">
            <div>
              <label htmlFor="kontakt-feld-1" className="block text-sm font-medium mb-2">Betreff *</label>
              <Input id="kontakt-feld-1"
                type="text"
                value={formData.subject}
                onChange={(e) => handleInputChange("subject", e.target.value)}
                placeholder="z.B. Heizung fällt aus, Wasserschaden Bad, neue Elektrik..."
                data-testid="input-subject"
                required
                aria-invalid={fehlerZeigen && !!pflichtFehler.subject}
              />
              {feldFehler("subject")}
            </div>

            <div>
              <label htmlFor="kontakt-feld-2" className="block text-sm font-medium mb-2">Kurze Beschreibung Ihres Vorhabens (optional)</label>
              <Textarea id="kontakt-feld-2"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                placeholder="z.B. was saniert werden soll, besondere Wünsche..."
                rows={4}
                className="text-base"
                data-testid="input-message"
              />
            </div>
            </div>

            <div className="space-y-6" hidden={schritt !== 2} data-testid="schritt-2">
            <div>
              <label className="block text-sm font-medium mb-2">Foto, Video, PDF oder Sprachnachricht (optional)</label>
              <p className="text-xs text-muted-foreground mb-2">Egal ob per Handy, Tablet oder Desktop – laden Sie hoch, was Sie haben.</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*,.pdf,audio/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                data-testid="input-file-upload"
              />
              <div
                className="border-2 border-dashed border-border rounded-md p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => fileInputRef.current?.click()}
                data-testid="button-upload-area"
              >
                <div className="flex justify-center gap-3 text-muted-foreground mb-2">
                  <Camera className="w-5 h-5" />
                  <Video className="w-5 h-5" />
                  <FileText className="w-5 h-5" />
                  <Mic className="w-5 h-5" />
                </div>
                <p className="font-medium text-sm mb-1">Klicken zum Hochladen</p>
                <p className="text-xs text-muted-foreground">Bilder, Videos, PDF oder Sprachnachricht (max. 5 Dateien, je 10 MB)</p>
              </div>
              <input
                ref={audioInputRef}
                id="contactform-audio"
                type="file"
                accept="audio/*"
                capture
                onChange={handleFileUpload}
                className="hidden"
                data-testid="input-audio-capture"
              />
              <label
                htmlFor="contactform-audio"
                className="mt-3 flex items-center justify-center gap-2 min-h-[44px] border border-border rounded-md px-4 py-2 text-sm font-medium cursor-pointer hover:border-primary/50 transition-colors"
                data-testid="button-audio-capture"
              >
                <Mic className="w-5 h-5" />
                Sprachnachricht aufnehmen
              </label>

              {formData.uploadedFiles.length > 0 && (
                <div className="space-y-2 mt-3">
                  {formData.uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-muted/50 rounded-md p-3">
                      <div className="flex items-center gap-2 overflow-hidden">
                        {file.type.startsWith("image/") ? (
                          <img src={file.dataUrl} alt={file.name} className="w-10 h-10 object-cover rounded" decoding="async" loading="lazy" width={400} height={300} />
                        ) : (
                          <FileText className="w-10 h-10 text-muted-foreground" />
                        )}
                        <div className="overflow-hidden">
                          <p className="text-sm font-medium truncate">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                        </div>
                      </div>
                      <Button aria-label="Aktion"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFile(index)}
                        data-testid={`button-remove-file-${index}`}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            </div>

            <div className="space-y-6" hidden={schritt !== 3} data-testid="schritt-3">
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-marine" />
                Termin (optional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                <button aria-label="Aktion"
                  type="button"
                  onClick={() => handleInputChange("terminWunsch", "kalender")}
                  className={`p-3 rounded-md border-2 transition-all text-left text-sm ${formData.terminWunsch === "kalender" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}
                  data-testid="button-terminWunsch-kalender"
                >
                  Termin direkt aus dem Kalender buchen
                </button>
                <button aria-label="Aktion"
                  type="button"
                  onClick={() => handleInputChange("terminWunsch", "email")}
                  className={`p-3 rounded-md border-2 transition-all text-left text-sm ${formData.terminWunsch === "email" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}
                  data-testid="button-terminWunsch-email"
                >
                  Termin später per E-Mail klären
                </button>
              </div>
              {formData.terminWunsch === "kalender" && (
                <CalendarWidget
                  selectedSlot={formData.inspektionTermin}
                  onSelect={(slot) => {
                    setFormData(prev => ({
                      ...prev,
                      inspektionTermin: slot ? slot.dateTime : "",
                      inspektionTerminFormatted: slot ? slot.formatted : ""
                    }));
                  }}
                />
              )}
            </div>

            <div className="pt-2 border-t">
              <KundenartFelder
                werte={formData}
                setzen={(feld, wert) => handleInputChange(feld, wert)}
                fehler={kundenartFehler}
                fehlerZeigen={fehlerZeigen}
                praefix="contactform"
              />
            </div>
            </div>

            <div className="space-y-6" hidden={schritt !== 4} data-testid="schritt-4">
            <div className="space-y-4">
              <div>
                <label htmlFor="contactform-anrede" className="block text-sm font-medium mb-2">Anrede *</label>
                <select
                  id="contactform-anrede"
                  value={formData.anrede}
                  onChange={(e) => handleInputChange("anrede", e.target.value)}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:text-sm"
                  data-testid="select-anrede"
                  required
                  aria-invalid={fehlerZeigen && !!pflichtFehler.anrede}
                >
                  <option value="">Bitte auswählen</option>
                  {ANREDEN.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
                {feldFehler("anrede")}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="kontakt-feld-3" className="block text-sm font-medium mb-2">Vorname *</label>
                  <Input id="kontakt-feld-3"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    placeholder="Vorname"
                    data-testid="input-firstname"
                    required
                    aria-invalid={fehlerZeigen && !!pflichtFehler.firstName}
                  />
                  {feldFehler("firstName")}
                </div>
                <div>
                  <label htmlFor="kontakt-feld-4" className="block text-sm font-medium mb-2">Nachname *</label>
                  <Input id="kontakt-feld-4"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    placeholder="Nachname"
                    data-testid="input-lastname"
                    required
                    aria-invalid={fehlerZeigen && !!pflichtFehler.lastName}
                  />
                  {feldFehler("lastName")}
                </div>
              </div>
              <div>
                <label htmlFor="kontakt-feld-5" className="block text-sm font-medium mb-2">Telefon *</label>
                <Input id="kontakt-feld-5"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="z. B. 0171 2345678"
                  data-testid="input-phone"
                  required
                  aria-invalid={fehlerZeigen && !!pflichtFehler.phone}
                />
                {feldFehler("phone")}
              </div>
              <div>
                <label htmlFor="kontakt-feld-6" className="block text-sm font-medium mb-2">E-Mail *</label>
                <Input id="kontakt-feld-6"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="name@beispiel.de"
                  data-testid="input-email"
                  required
                  aria-invalid={fehlerZeigen && !!pflichtFehler.email}
                />
                {feldFehler("email")}
              </div>
              <div>
                <label htmlFor="kontakt-strasse" className="block text-sm font-medium mb-2">Straße und Hausnummer *</label>
                <AddressAutocomplete id="kontakt-strasse"
                  value={formData.address}
                  onChange={(val) => handleInputChange("address", val)}
                  onSelect={(parts) => {
                    handleInputChange("address", parts.street);
                    handleInputChange("postalCode", parts.postalCode);
                    handleInputChange("city", parts.city);
                  }}
                  placeholder="Musterstraße 1"
                  data-testid="input-address"
                  aria-invalid={fehlerZeigen && !!pflichtFehler.address}
                />
                {feldFehler("address")}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="kontakt-feld-7" className="block text-sm font-medium mb-2">PLZ *</label>
                  <Input id="kontakt-feld-7"
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    placeholder="80000"
                    data-testid="input-postalCode"
                    required
                    aria-invalid={fehlerZeigen && !!pflichtFehler.postalCode}
                  />
                  {feldFehler("postalCode")}
                </div>
                <div>
                  <label htmlFor="kontakt-feld-8" className="block text-sm font-medium mb-2">Ort *</label>
                  <Input id="kontakt-feld-8"
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    placeholder="München"
                    data-testid="input-city"
                    required
                    aria-invalid={fehlerZeigen && !!pflichtFehler.city}
                  />
                  {feldFehler("city")}
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-center">* Pflichtfelder</p>
            </div>

            <div className="space-y-4 pt-2 border-t">
              <div>
                <label htmlFor="kontakt-objekt-strasse" className="block text-sm font-medium mb-1">Bauvorhaben-Adresse (falls abweichend von Ihrer Adresse)</label>
                <p className="text-xs text-muted-foreground mb-2">Nur ausfüllen, wenn die Arbeiten an einer anderen Adresse stattfinden.</p>
                <div className="mb-3">
                  <AddressAutocomplete id="kontakt-objekt-strasse"
                    value={formData.objektAddress}
                    onChange={(val) => handleInputChange("objektAddress", val)}
                    onSelect={(parts) => {
                      handleInputChange("objektAddress", parts.street);
                      handleInputChange("objektPostalCode", parts.postalCode);
                      handleInputChange("objektCity", parts.city);
                    }}
                    placeholder="Musterstraße 1"
                    data-testid="input-objekt-address"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="kontakt-feld-9" className="block text-sm font-medium mb-2">PLZ</label>
                    <Input id="kontakt-feld-9"
                      type="text"
                      value={formData.objektPostalCode}
                      onChange={(e) => handleInputChange("objektPostalCode", e.target.value)}
                      placeholder="80000"
                      data-testid="input-objekt-postalCode"
                    />
                  </div>
                  <div>
                    <label htmlFor="kontakt-feld-10" className="block text-sm font-medium mb-2">Ort</label>
                    <Input id="kontakt-feld-10"
                      type="text"
                      value={formData.objektCity}
                      onChange={(e) => handleInputChange("objektCity", e.target.value)}
                      placeholder="München"
                      data-testid="input-objekt-city"
                    />
                  </div>
                </div>
              </div>
            </div>
            </div>

            <div className="space-y-6" hidden={schritt !== 5} data-testid="schritt-5">
            <div data-testid="zusammenfassung">
              <h3 className="text-base font-semibold mb-3">Zusammenfassung</h3>
              <dl className="space-y-2 text-sm">
                {zusammenfassung.map(([name, wert]) => (
                  <div key={name} className="grid sm:grid-cols-3 gap-x-3 border-b border-border pb-2">
                    <dt className="text-muted-foreground">{name}</dt>
                    <dd className="sm:col-span-2 font-medium whitespace-pre-line break-words">{wert}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <DatenschutzKiHaken
              id="datenschutz-ki-checkbox"
              checked={datenschutzAkzeptiert}
              onChange={setDatenschutzAkzeptiert}
              testId="checkbox-datenschutz-ki"
            />
            </div>

            {/* Honeypot: fuer Menschen unsichtbar (0x0px, ausserhalb des Tab-Flusses,
                clip:rect statt reinem display:none/position:absolute, damit Spam-Bots,
                die auf Sichtbarkeit pruefen, das Feld trotzdem befuellen). */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              style={{
                position: "absolute",
                width: 0,
                height: 0,
                padding: 0,
                border: 0,
                overflow: "hidden",
                clip: "rect(0,0,0,0)",
                whiteSpace: "nowrap",
              }}
            />

            <div className="flex gap-3">
              {schritt > 1 && (
                <Button type="button" variant="outline" size="lg" onClick={() => geheZu(schritt - 1)} data-testid="button-zurueck">
                  Zurück
                </Button>
              )}
              {schritt < SCHRITTE.length ? (
                <Button key="weiter" type="button" size="lg" className="flex-1" onClick={weiter} disabled={schritt === 3 && terminOffen} data-testid="button-weiter">
                  Weiter
                </Button>
              ) : (
                <Button key="absenden" aria-label="Aktion" onClick={handleSubmit} disabled={isSubmitting || !canSubmit()} className="flex-1" size="lg" data-testid="button-submit">
                  {isSubmitting ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Wird gesendet...</>
                  ) : (
                    <><Check className="w-4 h-4 mr-2" />Anfrage absenden</>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </Huelle>
  );
}
