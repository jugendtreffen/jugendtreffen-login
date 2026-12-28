import {useEffect, useRef} from 'react'

import {navigate, routes} from '@redwoodjs/router'
import {Metadata} from '@redwoodjs/web'
import {
  Card,
  CardContent,
  CardDescription, CardEyebrow, CardFooter,
  CardHeader, CardTitle,
} from '@/components/ui/card'
import {RollingText} from '@/components/animate-ui/primitives/texts/rolling'
import {Button} from '@/components/ui/button'
import {Skeleton} from '@/components/ui/skeleton'
import {useCurrentEvent} from '@/hooks/CurrenteventHook'
import {formatDayMonth, formatYear} from '@/lib/utils'
import {Accordion, AccordionTrigger, AccordionItem, AccordionContent} from "src/components/ui/accordion"
import {
  ArrowRight,
  BedDouble,
  CalendarDays, ChevronDown, Copy,
  Euro,
  ExternalLink, Flame, Heart, Mail,
  MapPin,
  TrainFront,
  Users,
  Utensils
} from "lucide-react";
import {AccordionPanel} from "@base-ui/react";

const LandingPageView = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const {loading, currentEvent} = useCurrentEvent()
  const links = {
    location:
      "https://web.archive.org/web/20250614092529/https://jugendtreffen.at/wp-content/uploads/2024/06/904-Lageplan-Jugendtreffen-V2.pdf",
    program:
      "https://web.archive.org/web/20250614092529/https://jugendtreffen.at/wp-content/uploads/2025/05/Programm-Jugendtreffen-fu%CC%88r-Homepage.pdf",
    food:
      "https://web.archive.org/web/20250614092529/https://jugendtreffen.at/wp-content/uploads/2025/05/Jugendtreffen-2025-Essensplan.pdf",
  };

  const IBAN = 'AT11 3802 3000 0800 9615'
  const copyIban = async () => {
    await navigator.clipboard.writeText(IBAN)
  }

  const team = [
    { name: 'Stefan', role: 'Leitung Organisation' },
    { name: 'Klemens', role: 'Leitung Liturgie & Projektmanagement' },
    { name: 'Teresa', role: 'Leitung Musik' },
    { name: 'Don Matthäus', role: 'Koordination Programm' },
    { name: 'Michaela', role: 'Koordination Programm' },
    { name: 'Sr. Daniela', role: 'Koordination Austauschgruppen' },
    { name: 'P. Andreas', role: 'Geistliche Begleitung' },
    { name: 'P. Benedikt', role: 'Betreuung Mithhelfende & Geistliche Begleitung' },
  ]

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleCanPlay = () => video.play()

    video.addEventListener('canplay', handleCanPlay, {once: true})
    return () => video.removeEventListener('canplay', handleCanPlay)
  }, [])

  return (
    <>
      <Metadata title="Home" description="Home page"/>

      <section id="hero section">
        <div
          className="absolute w-screen h-screen inset-0 flex flex-col gap-2 items-center justify-center text-center bg-transparent z-10">
          <RollingText
            className="text-4xl md:text-7xl font-bold text-primary"
            text="Jugendtreffen"
          ></RollingText>
          {loading ? (
            <Skeleton className={'w-md max-w-2xl h-8 py-1'}/>
          ) : (
            <h2 className={'md:text-2xl'}>
              {formatDayMonth(currentEvent?.startDate)} bis{' '}
              {formatDayMonth(currentEvent?.endDate)}{' '}
              {formatYear(currentEvent?.endDate)} in Kremsmünster
            </h2>
          )}
          <Button onClick={() => navigate(routes.eventRegistration())}>
            Teilnehmen
            <ArrowRight/>
          </Button>
        </div>
        <video
          ref={videoRef}
          src="/aftermovie2025.webm"
          preload="metadata"
          autoPlay
          muted
          loop
          playsInline
          className="top-0 left-0 w-screen min-h-screen min-w-[177.78vh]"
        />
      </section>

      <section
        id="event"
        style={{contentVisibility: 'auto', containIntrinsicSize: '0 400px'}}
        className="flex flex-col p-6 md:px-12 mx-auto lg:py-0 h-full w-full my-12 gap-2"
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

      <section
        id="unterstuetzen"
        className="flex flex-col p-6 md:px-12 mx-auto lg:py-0 h-full w-full my-12 gap-2"
      >
        <div className="grid gap-6 lg:grid-cols-3">

          <div className="flex flex-col justify-center py-4">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary-foreground">
              Mittragen & Unterstützen
            </p>

            <h2 className="font-serif text-4xl leading-[1.1] tracking-tight text-foreground">
              Gemeinsam den
              <br />
              <span className="italic text-accent">
              Tisch bereiten.
            </span>
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#77766C]">
              Als gemeinnütziger Verein lebt das Jugendtreffen vom Gebet,
              vom ehrenamtlichen Dienst junger Erwachsener und von Spenden,
              die jedem Jugendlichen unabhängig vom finanziellen Hintergrund
              die Teilnahme ermöglichen.
            </p>
          </div>

          <Card className="min-h-[330px]">
            <CardHeader>
              <CardEyebrow className="flex items-center gap-2">
                <Flame size={13} />
                01 · Im Gebet & im Dienst
              </CardEyebrow>

              <CardTitle>
                Mitarbeit & Fürbitte
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 space-y-3">
              <CardDescription>
                „Wenn nicht der Herr alles bereitet und die Herzen berührt,
                ist alles vergebens.“ Darum bitten wir zuerst um dein Gebet
                für das Treffen.
              </CardDescription>

              <CardDescription>
                Du möchtest als junge/r Erwachsene/r ehrenamtlich mit
                anpacken – vom Aufbau über Musik und Kleingruppen bis
                zum stillen Dienst im Hintergrund? Melde dich gerne bei uns!
              </CardDescription>
            </CardContent>

            <CardFooter>
              <Button
                asChild
                className="rounded-full bg-primary px-5 text-xs uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
              >
                <a href="mailto:info@jugendtreffen.at?subject=Ich möchte beim Jugendtreffen mitarbeiten">
                  <Mail size={14} />
                  Zur Mitarbeit melden
                </a>
              </Button>
            </CardFooter>
          </Card>

          <Card className="min-h-[330px] border-card-foreground bg-card-foreground text-card">
            <CardHeader>
              <CardEyebrow className="flex items-center gap-2">
                <Heart size={13} />
                02 · Spende & Patenschaft
              </CardEyebrow>

              <CardTitle className="text-[#F3F0E7]">
                Teilnahme möglich machen
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 space-y-4">
              <p className="text-sm leading-relaxed text-[#D0D6CC]">
                Mit deiner Spende halten wir den Teilnahmebeitrag niedrig
                und unterstützen Jugendliche, die Hilfe brauchen.
                Mit rund 80 € übernimmst du zudem eine Patenschaft für
                Verpflegung & Quartier eines ehrenamtlichen Mitarbeiters.
              </p>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-accent">
                  Spendenkonto · Raiffeisenbank Pöllau-Birkfeld
                </p>

                <p className="text-xs">
                  Empfänger: jugendtreffen.at
                </p>

                <p className="mt-1 font-mono text-sm tracking-wide">
                  {IBAN}
                </p>

                <p className="mt-1 text-xs">
                  BIC: RZSTAT2G023
                </p>
              </div>
            </CardContent>

            <CardFooter>
              <Button
                onClick={copyIban}
                className="rounded-full bg-accent px-5 text-xs uppercase tracking-wider text-primary hover:bg-accent/90"
              >
                <Copy size={14} />
                IBAN kopieren
              </Button>
            </CardFooter>
          </Card>

        </div>
      </section>

      <section
        id="einblicke"
        style={{contentVisibility: 'auto', containIntrinsicSize: '0 400px'}}
        className="flex flex-col p-6 md:px-12 mx-auto lg:py-0 h-full w-full my-12 gap-2"
      >
        <div className="flex flex-row flex-wrap gap-4 w-full">
          <a
            href="https://www.jugendtreffen.at"
            target="_blank"
            rel="noreferrer"
          >
            <Card className="w-fit">
              <CardHeader>
                <CardDescription>Mehr Infos auf unserer</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-row">
                <h2 className="ml-2">Website</h2>
              </CardContent>
            </Card>
          </a>
          <a
            href="https://www.instagram.com/jugendtreffen/"
            target="_blank"
            rel="noreferrer"
          >
            <Card className="w-fit">
              <CardHeader>
                <CardDescription>Folge uns auf Instagramm</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-row">
                <h2 className="ml-2">jugendtreffen</h2>
              </CardContent>
            </Card>
          </a>
          <a
            href="https://open.spotify.com/playlist/5tiCqfN1eIQtjmtRklgP2Q"
            target="_blank"
            rel="noreferrer"
          >
            <Card className="w-fit">
              <CardHeader>
                <CardDescription>
                  Stimm dich mit unserer Playlist ein
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-row">
                <h2 className="ml-2">Jugendtreffen Worship</h2>
              </CardContent>
            </Card>
          </a>
          <a
            href="https://www.youtube.com/@jugendtreffenkremsmuenster"
            target="_blank"
            rel="noreferrer"
          >
            <Card className="w-fit">
              <CardHeader>
                <CardDescription>
                  Schau dich auf unserm Youtube-Kanal um
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-row">
                <h2 className="ml-2">@jugendtreffenkremsmuenster</h2>
              </CardContent>
            </Card>
          </a>
        </div>
      </section>

      <section className="flex flex-col border-t p-6 md:px-12 mx-auto lg:py-0 h-full w-full my-12 gap-2">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em]">
              Unser Team
            </p>

            <h2 className="font-serif text-3xl tracking-tight text-[#29483B]">
              Menschen hinter dem Jugendtreffen
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <Card
              key={member.name}
              className="rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-[#E4E0D5]"
            >
              <CardTitle className="text-lg text-[#29483B]">
                {member.name}
              </CardTitle>

              <CardDescription className="mt-1 text-xs">
                {member.role}
              </CardDescription>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="zeugnisse"
        className="my-12 w-full bg-accent px-6 py-16 text-accent-foreground md:px-12 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/75">
              Deine Geschichte zählt
            </p>
            <h2 className="max-w-2xl font-serif text-4xl leading-tight tracking-tight text-accent-foreground md:text-6xl">
              Was klingt in dir nach?
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-accent-foreground/85 md:text-lg">
              Ein Gedanke, eine Begegnung oder ein Moment, der dich beim
              Jugendtreffen bewegt hat: Erzähl uns davon. Deine Erfahrung hilft
              uns, das Treffen weiterzuentwickeln.
            </p>
          </div>

          <div className="rounded-2xl border border-accent-foreground/20 bg-accent-foreground/10 p-6 md:p-8">
            <p className="font-serif text-2xl leading-snug text-accent-foreground">
              „Manchmal wird aus einer geteilten Erfahrung neue Hoffnung.“
            </p>
            <p className="mt-4 text-sm leading-6 text-accent-foreground/75">
              Dein Bericht geht direkt an das Organisationsteam und wird nicht
              veröffentlicht. Du kannst ihn auch anonym senden.
            </p>
            <Button
              onClick={() => navigate('/zeugnis-einreichen')}
              className="mt-7 rounded-full bg-accent-foreground px-6 text-accent hover:bg-accent-foreground/90"
            >
              Erfahrung teilen
              <ArrowRight />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

export default LandingPageView
