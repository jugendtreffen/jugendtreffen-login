import { CalendarDays, ExternalLink, Play } from 'lucide-react'

import { Metadata } from '@redwoodjs/web'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

type StreamLink = {
  label: string
  href: string
}

type StreamDay = {
  name: string
  streams: StreamLink[]
}

type StreamYear = {
  year: string
  days: StreamDay[]
}

const years: StreamYear[] = [
  {
    year: '2026',
    days: [
      {
        name: 'Dienstag',
        streams: [
          {
            label: 'Nachmittag · 16:30 Opening + Sketch',
            href: 'https://youtube.com/live/WLS5mNrHck8',
          },
          {
            label: 'Abend · 20:00 Eröffnungsabend + Zeugnis',
            href: 'https://youtube.com/live/CTWKy0WojSU',
          },
        ],
      },
      {
        name: 'Mittwoch',
        streams: [
          {
            label: 'Vormittag · 8:30 Morgenlobpreis, 9:15 Talk',
            href: 'https://youtube.com/live/-9r7OE7ccXc',
          },
          { label: 'Messe · 10:45', href: 'https://youtube.com/live/dWkzfuDbKkQ' },
          {
            label: 'Abend · 20:15 Abend der Freude',
            href: 'https://youtube.com/live/TJdJ1Dj2BK0',
          },
        ],
      },
      {
        name: 'Donnerstag',
        streams: [
          {
            label: 'Vormittag · 8:30 Morgenlobpreis',
            href: 'https://youtube.com/live/57Agplncxb8',
          },
          { label: 'Messe · 11:00', href: 'https://youtube.com/live/py5Toajjm4U' },
          {
            label: 'Abend · 20:15 Abend der Barmherzigkeit',
            href: 'https://youtube.com/live/zeu9JFAnnGM',
          },
        ],
      },
      {
        name: 'Freitag',
        streams: [
          {
            label: 'Vormittag · 8:30 Morgenlobpreis, 9:15 Talk',
            href: 'https://youtube.com/live/dMdo8dZbhIU',
          },
          {
            label: 'Nachmittag · 14:00 Keynote, 16:15 Rosenkranz, 17:00 Messe',
            href: 'https://youtube.com/live/Zvkr5oHJHrk',
          },
          {
            label: 'Abend · 19:45 Theater',
            href: 'https://youtube.com/live/hBBYo_Uu5mo',
          },
        ],
      },
      {
        name: 'Samstag',
        streams: [
          {
            label: 'Vormittag · 11:15 Messe Heiligenkreuz',
            href: 'https://youtube.com/live/_H-x-tAZq2o',
          },
          {
            label: 'Abend · 20:00 Abend des Heiligen Geistes',
            href: 'https://youtube.com/live/9vGAc8r4z08',
          },
        ],
      },
      {
        name: 'Sonntag',
        streams: [
          {
            label: 'Vormittag · 8:30 Morgenlobpreis, 9:00 Talk',
            href: 'https://youtube.com/live/2J-_Gn5QeQY',
          },
          { label: 'Messe · 11:30', href: 'https://youtube.com/live/XwBwUP1Pmzg' },
        ],
      },
    ],
  },
  {
    year: '2025',
    days: [
      {
        name: 'Dienstag',
        streams: [
          {
            label: 'Nachmittag · 16:30 Opening + Sketch',
            href: 'https://youtube.com/live/88vEcBZimcA?feature=share',
          },
          {
            label: 'Abend · 19:30 Eröffnungsabend + Zeugnis',
            href: 'https://youtu.be/V_nt-k1wnDQ',
          },
        ],
      },
      {
        name: 'Mittwoch',
        streams: [
          {
            label: 'Vormittag · 8:30 Morgenlobpreis, 9:15 Talk',
            href: 'https://youtube.com/live/gtF02chyC-Y?feature=share',
          },
          {
            label: 'Messe · 10:45',
            href: 'https://youtube.com/live/wWnpPV03m2o?feature=share',
          },
          {
            label: 'Abend · 19:45 Abend der Freude',
            href: 'https://youtube.com/live/S9ItytuC6uU?feature=share',
          },
        ],
      },
      {
        name: 'Donnerstag',
        streams: [
          {
            label: 'Vormittag · 8:30 Morgenlobpreis, 9:15 Vorstellung der Workshops, 9:30 Workshops I',
            href: 'https://youtu.be/kVlSsztCn48',
          },
          {
            label: 'Nachmittag · 14:30 Workshops II',
            href: 'https://youtube.com/live/E721LvTY7xw?feature=share',
          },
          {
            label: 'Abend · 19:30 Messe, Prozession, Abend der Barmherzigkeit',
            href: 'https://youtube.com/live/3W1ppXS-z5E?feature=share',
          },
        ],
      },
      {
        name: 'Freitag',
        streams: [
          {
            label: 'Vormittag · 8:30 Morgenlobpreis, 9:15 Talk',
            href: 'https://youtube.com/live/LxbEA43ZKaQ?feature=share',
          },
          {
            label: 'Nachmittag · 16:30 Rosenkranz, 17:00 Messe',
            href: 'https://youtube.com/live/LBGv_lI0yMc?feature=share',
          },
          {
            label: 'Abend · 19:45 Theater',
            href: 'https://youtube.com/live/g8YUtue6-bE?feature=share',
          },
        ],
      },
      {
        name: 'Samstag',
        streams: [
          {
            label: 'Nachmittag · 17:15 Vesper',
            href: 'https://youtube.com/live/0dEYtKKYUiw?feature=share',
          },
          {
            label: 'Abend · Abend des Heiligen Geistes',
            href: 'https://youtube.com/live/AIHUXTu3v3M?feature=share',
          },
        ],
      },
      {
        name: 'Sonntag',
        streams: [
          {
            label: 'Vormittag · 8:30 Morgenlobpreis, 9:15 Don Rupi will’s wissen',
            href: 'https://youtube.com/live/ERNxSfgjlvY?feature=share',
          },
          {
            label: 'Messe · 11:30',
            href: 'https://youtube.com/live/EgRi5UTg8vg?feature=share',
          },
        ],
      },
    ],
  },
  {
    year: '2024',
    days: [
      {
        name: 'Samstag',
        streams: [
          {
            label: 'Aufzeichnung ansehen',
            href: 'https://www.youtube.com/live/wN-FvgfVFVY?si=SVHePODtFzFpWcL1',
          },
        ],
      },
      {
        name: 'Sonntag',
        streams: [
          {
            label: 'Aufzeichnung ansehen',
            href: 'https://www.youtube.com/live/AafoiUTwK9s?si=dRUzAVVdreCz9OnV',
          },
        ],
      },
      {
        name: 'Montag',
        streams: [
          {
            label: 'Aufzeichnung ansehen',
            href: 'https://www.youtube.com/live/8GN5fiMNnM8?si=UeDMeinhdtsV3mvr',
          },
        ],
      },
      {
        name: 'Dienstag',
        streams: [
          {
            label: 'Aufzeichnung ansehen',
            href: 'https://www.youtube.com/live/sHhi2AINmlc?si=lGAIs-JPK_NZdgkc',
          },
        ],
      },
      {
        name: 'Mittwoch',
        streams: [
          {
            label: 'Aufzeichnung ansehen',
            href: 'https://www.youtube.com/live/2_5rL1mD1-A?si=4azQA3zg1FinHJ9g',
          },
        ],
      },
      {
        name: 'Donnerstag',
        streams: [
          {
            label: 'Aufzeichnung ansehen',
            href: 'https://www.youtube.com/live/t3lyvrWwE7E?si=h----DX6U66IkMSW',
          },
        ],
      },
    ],
  },
]

const playlist2026 =
  'https://www.youtube.com/playlist?list=PLYcv2RAM16rNAHd7hALMge0a9eG7Zo9US'

const LivestreamPage = () => (
  <>
    <Metadata
      title="Livestreams & Aufzeichnungen"
      description="Livestreams und Aufzeichnungen des Jugendtreffens Kremsmünster aus den Jahren 2024, 2025 und 2026."
    />

    <section className="bg-background px-6 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 md:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Momente des Treffens
          </p>
          <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight text-primary md:text-6xl">
            Livestreams{' '}
            <span className="italic text-accent">&amp; Aufzeichnungen</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            Um das Jugendtreffen auch aus der Ferne miterleben zu können: Hier
            findest du die Streams und Aufzeichnungen der vergangenen Jahre.
          </p>
        </header>

        <a
          href={playlist2026}
          target="_blank"
          rel="noreferrer"
          className="mb-10 flex flex-col gap-5 rounded-2xl bg-primary p-6 text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between md:p-8"
        >
          <span>
            <span className="block font-serif text-2xl md:text-3xl">
              Alle Streams an einem Ort
            </span>
          </span>
          <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-5 py-3 text-sm font-medium transition-colors hover:bg-primary-foreground/20">
            <Play aria-hidden="true" className="size-4 fill-current" />
            Playlist öffnen
            <ExternalLink aria-hidden="true" className="size-4" />
          </span>
        </a>

        <div className="mb-5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Zum Wiedererleben
          </p>
          <h2 className="font-serif text-2xl tracking-tight text-primary md:text-3xl">
            Archiv nach Jahr
          </h2>
        </div>

        <Accordion multiple className="gap-3 border-t-0">
          {years.map((year) => {
            const streamCount = year.days.reduce(
              (count, day) => count + day.streams.length,
              0
            )

            return (
              <AccordionItem
                key={year.year}
                value={year.year}
                className="overflow-hidden rounded-2xl border border-border bg-card px-5 shadow-sm md:px-7"
              >
                <AccordionTrigger className="py-5">
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted text-primary">
                      <CalendarDays aria-hidden="true" className="size-5" />
                    </span>
                    <span>
                      <span className="block font-serif text-2xl font-semibold text-foreground">
                        {year.year}
                      </span>
                      <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                        {year.days.length} Tage im Archiv
                      </span>
                    </span>
                  </span>
                  <span className="mr-2 shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {streamCount} {year.year === '2024' ? 'Aufzeichnungen' : 'Streams'}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 pl-0 pr-0">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {year.days.map((day) => (
                      <section
                        key={`${year.year}-${day.name}`}
                        className="rounded-xl border border-border/70 bg-background/70 p-4"
                      >
                        <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                          {day.name}
                        </h3>
                        <ul className="space-y-2">
                          {day.streams.map((stream) => (
                            <li key={stream.href}>
                              <a
                                href={stream.href}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-start gap-3 rounded-lg border border-border/70 bg-card px-3 py-3 text-sm leading-5 text-foreground transition-colors hover:border-primary/30 hover:bg-muted/70"
                              >
                                <Play
                                  aria-hidden="true"
                                  className="mt-0.5 size-4 shrink-0 fill-primary text-primary"
                                />
                                <span className="min-w-0 flex-1">{stream.label}</span>
                                <ExternalLink
                                  aria-hidden="true"
                                  className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                                />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </div>
    </section>
  </>
)

export default LivestreamPage
