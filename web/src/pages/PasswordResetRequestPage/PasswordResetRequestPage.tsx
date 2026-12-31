import { useState } from 'react'
import { Link, routes } from '@redwoodjs/router'
import { Metadata } from '@redwoodjs/web'

import { useAuth } from 'src/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const PasswordResetRequestPage = () => {
  const { client } = useAuth()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('loading')
    setMessage('')

    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/verify?next=/passwort-zuruecksetzen&type=recovery`,
    })

    if (error) {
      setStatus('error')
      setMessage(error.message)
      return
    }

    setStatus('success')
  }

  return (
    <>
      <Metadata title="Passwort vergessen" description="Passwort zurücksetzen" />
      <div className="flex min-h-[70vh] w-full items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Passwort zurücksetzen</CardTitle>
          </CardHeader>
          <CardContent>
            {status === 'success' ? (
              <div className="space-y-5">
                <p>Wenn zu dieser E-Mail-Adresse ein Konto gehört, erhältst du einen Link zum Zurücksetzen deines Passworts.</p>
                <Link className="underline" to={routes.login()}>
                  Zur Anmeldung
                </Link>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={onSubmit}>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="E-Mail-Adresse"
                  aria-label="E-Mail-Adresse"
                />
                {status === 'error' && (
                  <p className="text-sm text-destructive">{message}</p>
                )}
                <Button type="submit" disabled={status === 'loading'} className="w-full">
                  {status === 'loading' ? 'Wird gesendet...' : 'Reset-Link senden'}
                </Button>
                <Link className="block text-center text-sm underline" to={routes.login()}>
                  Zurück zur Anmeldung
                </Link>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}

export default PasswordResetRequestPage
