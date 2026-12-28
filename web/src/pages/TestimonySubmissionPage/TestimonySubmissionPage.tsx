import { useState, type FormEvent } from 'react'

import { ArrowLeft, CheckCircle2, Heart, Send } from 'lucide-react'

import { navigate } from '@redwoodjs/router'
import { Metadata, useMutation } from '@redwoodjs/web'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const SUBMIT_TESTIMONY = gql`
  mutation SubmitTestimony($input: SubmitTestimonyInput!) {
    submitTestimony(input: $input)
  }
`

const TestimonySubmissionPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitTestimony, { loading }] = useMutation(SUBMIT_TESTIMONY)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitError('')

    try {
      await submitTestimony({
        variables: {
          input: {
            message: message.trim(),
            name: name.trim() || null,
            email: email.trim() || null,
            website,
          },
        },
      })
      setSubmitted(true)
    } catch {
      setSubmitError(
        'Dein Erfahrungsbericht konnte gerade nicht gesendet werden. Bitte versuche es später erneut.'
      )
    }
  }

  return (
    <>
      <Metadata
        title="Erfahrung teilen"
        description="Teile deine Erfahrung mit dem Organisationsteam des Jugendtreffens."
      />

      <section className="min-h-[70vh] bg-accent px-6 pb-16 pt-32 text-accent-foreground md:px-10 md:pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <button
              type="button"
              onClick={() => navigate('/#zeugnisse')}
              className="mb-10 inline-flex w-fit items-center gap-2 text-sm text-accent-foreground/75 transition-colors hover:text-accent-foreground"
            >
              <ArrowLeft className="size-4" />
              Zurück zum Jugendtreffen
            </button>
            <Heart className="mb-5 size-8" aria-hidden="true" />
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/75">
              Deine Geschichte zählt
            </p>
            <h1 className="font-serif text-4xl leading-tight tracking-tight text-accent-foreground md:text-5xl">
              Teile, was dich bewegt hat.
            </h1>
            <p className="mt-5 max-w-md leading-7 text-accent-foreground/85">
              Was ist dir vom Jugendtreffen geblieben? Wir freuen uns, von
              deinen Erlebnissen und Gedanken zu hören.
            </p>
            <p className="mt-6 max-w-md text-sm leading-6 text-accent-foreground/75">
              Dein Bericht wird ausschließlich an das Organisationsteam
              übermittelt und nicht veröffentlicht. Name und E-Mail-Adresse sind
              freiwillig; du kannst auch anonym schreiben.
            </p>
          </div>

          <div className="rounded-3xl border border-accent-foreground/20 bg-background p-6 text-foreground shadow-xl shadow-black/10 sm:p-9">
            {submitted ? (
              <div
                className="flex min-h-80 flex-col items-start justify-center"
                role="status"
              >
                <span className="mb-5 rounded-2xl bg-accent p-4 text-accent-foreground">
                  <CheckCircle2 className="size-7" aria-hidden="true" />
                </span>
                <h2 className="font-serif text-3xl text-accent">
                  Danke fürs Teilen!
                </h2>
                <p className="mt-3 max-w-md leading-7 text-muted-foreground">
                  Deine Erfahrung wurde an das Organisationsteam gesendet.
                </p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={onSubmit}>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Deine Nachricht
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-accent">
                    Was möchtest du erzählen?
                  </h2>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="testimony-message"
                    className="text-sm font-medium text-accent"
                  >
                    Deine Erfahrung <span aria-hidden="true">*</span>
                  </label>
                  <Textarea
                    id="testimony-message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={7}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Ein Moment, eine Begegnung oder ein Gedanke, der dir geblieben ist …"
                    className="w-full resize-y rounded-xl border border-accent/30 bg-background px-4 py-3 leading-6 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                  <p className="text-right text-xs text-muted-foreground">
                    {message.length}/5000
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="testimony-name"
                      className="text-sm font-medium text-accent"
                    >
                      Name{' '}
                      <span className="font-normal text-muted-foreground">
                        (optional)
                      </span>
                    </label>
                    <Input
                      id="testimony-name"
                      name="name"
                      maxLength={120}
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="w-full rounded-xl border border-accent/30 bg-background px-4 py-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="testimony-email"
                      className="text-sm font-medium text-accent"
                    >
                      E-Mail{' '}
                      <span className="font-normal text-muted-foreground">
                        (optional)
                      </span>
                    </label>
                    <Input
                      id="testimony-email"
                      name="email"
                      type="email"
                      maxLength={254}
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="w-full rounded-xl border border-accent/30 bg-background px-4 py-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    />
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                >
                  <label htmlFor="testimony-website">Website</label>
                  <input
                    id="testimony-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
                  >
                    {submitError}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="h-12 w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Send aria-hidden="true" />
                  {loading ? 'Wird gesendet …' : 'Erfahrung senden'}
                </Button>
                <p className="text-center text-xs leading-5 text-muted-foreground">
                  Deine Angaben werden nur zur Übermittlung deines Berichts an
                  das Organisationsteam verwendet.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default TestimonySubmissionPage
