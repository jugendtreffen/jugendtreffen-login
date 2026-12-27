import { Metadata } from '@redwoodjs/web'
import { BarChart3, Cookie, Mail, ShieldCheck } from 'lucide-react'

const sections = [
  { id: 'kontakt', label: 'Kontakt & Datenspeicherung' },
  { id: 'inhalte-dritter', label: 'Inhalte Dritter' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'analytics', label: 'Vercel Analytics' },
  { id: 'rechte', label: 'Ihre Rechte' },
]

const PrivacyPolicyPage = () => (
  <>
    <Metadata
      title="Datenschutz"
      description="Datenschutzerklärung des Jugendtreffens Kremsmünster"
    />

    <article className="mx-auto w-full max-w-5xl px-6 pb-20 pt-32 md:px-10">
      <header className="mb-10 border-b border-border pb-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Jugendtreffen Kremsmünster
        </p>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-primary md:text-6xl">
          Datenschutzerklärung
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">
          Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen.
          Wir verarbeiten Ihre Daten daher ausschließlich auf Grundlage der
          gesetzlichen Bestimmungen (DSGVO und TKG 2021). In diesen
          Datenschutzinformationen informieren wir Sie über die wichtigsten
          Aspekte der Datenverarbeitung im Rahmen unserer Website.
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
          id="kontakt"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <Mail aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Kontakt mit uns
            </h2>
          </div>
          <h3 className="mb-2 text-lg font-semibold">
            Datenverarbeitung &amp; Datenspeicherung
          </h3>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              Wenn Sie per Formular auf der Website oder per E-Mail Kontakt mit
              uns aufnehmen, werden Ihre angegebenen Daten zwecks Bearbeitung
              der Anfrage und für den Fall von Anschlussfragen bei uns
              gespeichert. Zudem werden die im Zuge der Anmeldung zum
              Jugendtreffen angegebenen Daten zeitlich unbegrenzt zu
              Werbezwecken gespeichert und genutzt. Die zur Verfügung gestellten
              Daten werden ausschließlich an das Organisationsteam
              weitergeleitet.
            </p>
            <p>
              Sollten Sie mit der Speicherung Ihrer personenbezogenen Daten
              nicht mehr einverstanden sein, werden wir die gespeicherten Daten
              auf Ihre Weisung hin löschen. Schreiben Sie uns dazu eine E-Mail
              an{' '}
              <a
                className="font-medium text-primary underline underline-offset-4"
                href="mailto:info@jugendtreffen.at"
              >
                info@jugendtreffen.at
              </a>
              . Haben sich Ihre personenbezogenen Daten geändert, werden wir
              diese nach Ihrer Information richtigstellen.
            </p>
          </div>
        </section>

        <section
          id="inhalte-dritter"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Einbindung von Diensten und Inhalten Dritter
            </h2>
          </div>
          <p className="leading-7 text-muted-foreground">
            Es kann vorkommen, dass innerhalb dieses Onlineangebotes Inhalte
            Dritter, wie zum Beispiel Videos von YouTube, Kartenmaterial von
            Google Maps, RSS-Feeds oder Grafiken von anderen Webseiten
            eingebunden werden. Dies setzt immer voraus, dass die Anbieter
            dieser Inhalte (nachfolgend „Dritt-Anbieter“) die IP-Adresse der
            Nutzer wahrnehmen. Denn ohne die IP-Adresse könnten sie die Inhalte
            nicht an den Browser des jeweiligen Nutzers senden. Die IP-Adresse
            ist damit für die Darstellung dieser Inhalte erforderlich. Wir
            bemühen uns, nur solche Inhalte zu verwenden, deren jeweilige
            Anbieter die IP-Adresse lediglich zur Auslieferung der Inhalte
            verwenden. Wir haben jedoch keinen Einfluss darauf, falls
            Dritt-Anbieter die IP-Adresse zum Beispiel für statistische Zwecke
            speichern. Soweit uns dies bekannt ist, klären wir die Nutzer
            darüber auf.
          </p>
        </section>

        <section
          id="cookies"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <Cookie aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Cookies
            </h2>
          </div>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              Unsere Website kann Cookies verwenden. Dabei handelt es sich um
              kleine Textdateien, die mit Hilfe des Browsers auf Ihrem Endgerät
              abgelegt werden. Sie richten keinen Schaden an. Einige Cookies
              bleiben auf Ihrem Endgerät gespeichert, bis Sie diese löschen;
              sie können beispielsweise dazu dienen, Einstellungen für einen
              späteren Besuch zu speichern.
            </p>
            <p>
              Vercel Analytics, das wir zur statistischen Auswertung der
              Websitenutzung einsetzen, verwendet keine Cookies. Informationen
              dazu finden Sie im Abschnitt{' '}
              <a
                className="font-medium text-primary underline underline-offset-4"
                href="#analytics"
              >
                Vercel Analytics
              </a>
              .
            </p>
            <p>
              Wenn Sie dies nicht wünschen, können Sie Ihren Browser so
              einrichten, dass er Sie über das Setzen von Cookies informiert
              und Sie dies nur im Einzelfall erlauben. Bei der Deaktivierung
              von Cookies kann die Funktionalität unserer Website eingeschränkt
              sein.
            </p>
          </div>
        </section>

        <section
          id="analytics"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <BarChart3 aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Vercel Analytics
            </h2>
          </div>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              Wir verwenden Vercel Analytics, einen Webanalysedienst von Vercel
              Inc., um die Nutzung unserer Website statistisch auszuwerten und
              unser Angebot zu verbessern. Anstelle von Google Analytics kommt
              ausschließlich Vercel Analytics zum Einsatz.
            </p>
            <p>
              Vercel Analytics arbeitet ohne Analyse-Cookies. Dabei werden
              Nutzungsinformationen wie aufgerufene Seiten und technische
              Informationen zum Besuch verarbeitet. Die Auswertung erfolgt in
              aggregierter Form; wir verwenden den Dienst nicht, um einzelne
              Besucher persönlich zu identifizieren.
            </p>
          </div>
        </section>

        <section
          id="rechte"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-muted p-3 text-primary">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
            <h2 className="font-serif text-2xl font-semibold text-primary md:text-3xl">
              Ihre Rechte
            </h2>
          </div>
          <p className="leading-7 text-muted-foreground">
            Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung,
            Löschung, Einschränkung, Datenübertragbarkeit, Widerruf und
            Widerspruch zu. Wenn Sie glauben, dass die Verarbeitung Ihrer Daten
            gegen das Datenschutzrecht verstößt oder Ihre datenschutzrechtlichen
            Ansprüche sonst in einer Weise verletzt worden sind, können Sie sich
            bei der Aufsichtsbehörde beschweren.
          </p>
        </section>
      </div>
    </article>
  </>
)

export default PrivacyPolicyPage
