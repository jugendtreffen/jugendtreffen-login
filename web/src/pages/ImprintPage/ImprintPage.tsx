import { Building2, Copyright, Landmark, Link2, Target } from 'lucide-react'

import { Metadata } from '@redwoodjs/web'

const sections = [
  { id: 'anbieter', label: 'Dienstanbieter' },
  { id: 'bankverbindung', label: 'Bankverbindung' },
  { id: 'richtung', label: 'Grundlegende Richtung' },
  { id: 'links', label: 'Links' },
  { id: 'haftung-copyright', label: 'Haftung & Copyright' },
]

const ImprintPage = () => (
  <>
    <Metadata
      title="Impressum"
      description="Impressum des Jugendtreffens Kremsmünster"
    />

    <article className="mx-auto w-full max-w-5xl px-6 pb-20 pt-32 md:px-10">
      <header className="mb-10 border-b border-border pb-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Jugendtreffen Kremsmünster
        </p>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-primary md:text-6xl">
          Impressum
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">
          Offenlegung gemäß § 25 Mediengesetz
        </p>
        <nav aria-label="Inhalt" className="mt-8 flex flex-wrap gap-2">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-muted"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="space-y-6">
        <section
          id="anbieter"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <Building2 aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Dienstanbieter und Medieninhaber
            </h2>
          </div>
          <address className="space-y-2 not-italic leading-7 text-muted-foreground">
            <p className="font-semibold text-foreground">
              Verein Jugendtreffen Pöllau
            </p>
            <p>Oberneuberg 1, 8225 Pöllauberg</p>
            <p>
              Telefon:{' '}
              <a
                className="font-medium text-primary underline underline-offset-4"
                href="tel:+4367762425646"
              >
                +43 677 624 256 46
              </a>
            </p>
            <p>
              E-Mail:{' '}
              <a
                className="font-medium text-primary underline underline-offset-4"
                href="mailto:info@jugendtreffen.at"
              >
                info@jugendtreffen.at
              </a>
            </p>
          </address>
        </section>

        <section
          id="bankverbindung"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <Landmark aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Bankverbindung
            </h2>
          </div>
          <div className="space-y-2 leading-7 text-muted-foreground">
            <p>Raiffeisenbank Pöllau-Birkfeld</p>
            <p>
              IBAN:{' '}
              <span className="font-mono font-medium text-foreground">
                AT11 3802 3000 0800 9615
              </span>
            </p>
            <p>
              BIC:{' '}
              <span className="font-mono font-medium text-foreground">
                RZSTAT2G023
              </span>
            </p>
          </div>
        </section>

        <section
          id="richtung"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <Target aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Grundlegende Richtung
            </h2>
          </div>
          <p className="leading-7 text-muted-foreground">
            Diese Webseite dient zur Information über und zur Anmeldung für das
            Jugendtreffen, das jährlich stattfindet.
          </p>
        </section>

        <section
          id="links"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <Link2 aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Links
            </h2>
          </div>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              Bei Verlinkungen auf weitere Online-Angebote übernimmt das
              Jugendtreffen keine Haftung für Inhalt, Funktionalität und
              Verfügbarkeit der verlinkten Website(n). Dies gilt auch bei allen
              anderen direkten oder indirekten Verweisen oder Verlinkungen auf
              fremde Internetangebote. Links auf diese Website sind erwünscht,
              wenn sie als externe Links in einem eigenen Browserfenster
              gestaltet sind. Eine Übernahme des Hauptfensters in einen Frame
              des Linksetzers ist unzulässig.
            </p>
            <p>
              Sollte eine Website, auf die das Jugendtreffen verlinkt hat,
              rechtswidrige Inhalte enthalten, so bittet das Jugendtreffen um
              Mitteilung; der Link wird dann umgehend entfernt.
            </p>
          </div>
        </section>

        <section
          id="haftung-copyright"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <Copyright aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Haftungshinweis &amp; Copyright
            </h2>
          </div>
          <p className="leading-7 text-muted-foreground">
            Alle Inhalte dieser Homepage, inklusive Texte, Bilder, Fotos und
            Logos, sind urheberrechtlich geschützt. Die Informationen sind nur
            für die persönliche Verwendung bestimmt. Jede weitergehende Nutzung,
            insbesondere die Speicherung in Datenbanken, Veröffentlichung,
            Vervielfältigung, jede Form von gewerblicher Nutzung sowie die
            Weitergabe an Dritte – auch in Teilen oder in überarbeiteter Form –
            ist ohne Zustimmung des Jugendtreffens untersagt.
          </p>
        </section>
      </div>
    </article>
  </>
)

export default ImprintPage
