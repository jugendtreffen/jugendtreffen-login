import {BedDouble, CalendarDays, Euro, ExternalLink, MapPin, TrainFront, Users, Utensils} from "lucide-react";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";

export const InfoSection = () => {
  const links = {
    location:
      "https://web.archive.org/web/20250614092529/https://jugendtreffen.at/wp-content/uploads/2024/06/904-Lageplan-Jugendtreffen-V2.pdf",
    program:
      "https://web.archive.org/web/20250614092529/https://jugendtreffen.at/wp-content/uploads/2025/05/Programm-Jugendtreffen-fu%CC%88r-Homepage.pdf",
    food:
      "https://web.archive.org/web/20250614092529/https://jugendtreffen.at/wp-content/uploads/2025/05/Jugendtreffen-2025-Essensplan.pdf",
  };

  return (
    <section
      id="infos"
      style={{contentVisibility: 'auto', containIntrinsicSize: '0 400px'}}
      className="z-5 flex flex-col bg-background p-6 md:px-12 mx-auto h-full w-full py-12 gap-2"
    >
      <Accordion multiple className="w-full divide-y">

        <AccordionItem value="location">
          <AccordionTrigger className="group flex w-full items-center justify-between py-5 text-left font-semibold">
              <span className="flex items-center gap-3">
                <MapPin className="size-5"/>
                Ort & Termin
              </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pl-8 text-sm leading-relaxed">
            <p>Das Jugendtreffen findet im Stift Kremsmünster statt.</p>
            <p className="mt-2 font-semibold">Stift 1, 4550 Kremsmünster</p>
            <p>15. – 20. Juli 2025</p>
            <a href={links.location} target="_blank" rel="noreferrer"
               className="mt-3 inline-flex items-center gap-2 underline">
              Lageplan ansehen <ExternalLink size={15}/>
            </a>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="program">
          <AccordionTrigger className="group flex w-full items-center justify-between py-5 text-left font-semibold">
              <span className="flex items-center gap-3">
                <CalendarDays className="size-5"/>
                Programm
              </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pl-8 text-sm leading-relaxed">
            <p>Alle Programmpunkte und Aktivitäten des Jugendtreffens findest du im offiziellen Programm.</p>
            <a href={links.program} target="_blank" rel="noreferrer"
               className="mt-3 inline-flex items-center gap-2 underline">
              Programm 2025 ansehen <ExternalLink size={15}/>
            </a>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="accommodation">
          <AccordionTrigger className="group flex w-full items-center justify-between py-5 text-left font-semibold">
              <span className="flex items-center gap-3">
                <BedDouble className="size-5"/>
                Unterkunft
              </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pl-8 text-sm leading-relaxed">
            <p>Die Unterbringung erfolgt geschlechtergetrennt in Schulräumlichkeiten und ist bereits im
              Teilnahmebeitrag enthalten.</p>

            <div className="mt-3 rounded-xl border p-4">
              <p className="font-semibold">Eigenes Zimmer im Haus Subiaco</p>
              <p className="mt-1 text-muted-foreground">Volljährige können alternativ im nahe gelegenen Haus Subiaco
                übernachten.</p>
              <p className="mt-2 font-semibold">35 € / Nacht</p>
              <p className="mt-2">Bitte bei der Anmeldung angeben.</p>
            </div>
            <p className="mt-3 text-muted-foreground">
              Minderjährige können nur gemeinsam mit volljährigen Geschwistern o. Ä. im Haus Subiaco übernachten.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="food">
          <AccordionTrigger className="group flex w-full items-center justify-between py-5 text-left font-semibold">
              <span className="flex items-center gap-3">
                <Utensils className="size-5"/>
                Verpflegung
              </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pl-8 text-sm leading-relaxed">
            <p>Für alle angemeldeten Teilnehmer gibt es ein Catering mit Vollpension.</p>
            <a href={links.food} target="_blank" rel="noreferrer"
               className="mt-3 inline-flex items-center gap-2 underline">
              Essensplan ansehen <ExternalLink size={15}/>
            </a>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="age">
          <AccordionTrigger className="group flex w-full items-center justify-between py-5 text-left font-semibold">
              <span className="flex items-center gap-3">
                <Users className="size-5"/>
                Altersgrenze
              </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pl-8 text-sm leading-relaxed">
            <p>Teilnehmende müssen mindestens 14 Jahre alt sein oder in diesem Schuljahr (2024/25) die 8. Schulstufe
              besucht haben.</p>

            <div className="mt-3 rounded-xl bg-muted p-4">
              <p className="text-sm text-muted-foreground">Stichtag</p>
              <p className="font-semibold">31.08.2011</p>
            </div>

            <p className="mt-3">Eine Teilnahme ist bis zum 30. Lebensjahr möglich.</p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="costs">
          <AccordionTrigger className="group flex w-full items-center justify-between py-5 text-left font-semibold">
              <span className="flex items-center gap-3">
                <Euro className="size-5"/>
                Kosten
              </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pl-8 text-sm leading-relaxed">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-muted p-4">
                <p className="text-sm text-muted-foreground">Frühbucher</p>
                <p className="text-2xl font-semibold">170 €</p>
                <p className="text-xs text-muted-foreground">Bis 15. Juni</p>
              </div>

              <div className="rounded-xl bg-muted p-4">
                <p className="text-sm text-muted-foreground">Regulär</p>
                <p className="text-2xl font-semibold">190 €</p>
                <p className="text-xs text-muted-foreground">Danach</p>
              </div>
            </div>

            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>Bei Teilnahme an einzelnen oder mehreren Tagen werden die Kosten entsprechend berechnet.</li>
              <li>Für Geschwister gibt es einen Rabatt.</li>
              <li>An finanziellen Gründen soll die Teilnahme nicht scheitern.</li>
            </ul>

            <p className="mt-4">
              Bei finanziellen Fragen:
              <a href="mailto:info@jugendtreffen.at" className="ml-1 underline">
                info@jugendtreffen.at
              </a>
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="arrival">
          <AccordionTrigger className="group flex w-full items-center justify-between py-5 text-left font-semibold">
              <span className="flex items-center gap-3">
                <TrainFront className="size-5"/>
                Anreise
              </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pl-8 text-sm leading-relaxed">
            <p>Die Anreise erfolgt selbständig. Wir empfehlen die Nutzung öffentlicher Verkehrsmittel.</p>

            <div className="mt-3 rounded-xl bg-muted p-4">
              <p className="font-semibold">Bahnhof Kremsmünster</p>
              <p className="mt-1 text-muted-foreground">
                Am Anreisetag wird ein Shuttle-Service für das Gepäck bereitgestellt.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
)

}
