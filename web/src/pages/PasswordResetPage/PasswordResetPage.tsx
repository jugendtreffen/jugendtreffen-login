import { useState } from 'react'
import { navigate, routes } from '@redwoodjs/router'
import { Metadata } from '@redwoodjs/web'

import { useAuth } from 'src/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const PasswordResetPage = () => {
  const { client, isAuthenticated } = useAuth()
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')

    if (password !== confirmation) {
      setStatus('error')
      setMessage('Die Passwörter stimmen nicht überein.')
      return
    }

    setStatus('loading')
    const { error } = await client.auth.updateUser({ password })

    if (error) {
      setStatus('error')
      setMessage(error.message)
      return
    }

    setStatus('success')
  }

  if (!isAuthenticated) {
    return (
      <>
        <Metadata title="Passwort zurücksetzen" description="Passwort zurücksetzen" />
        <div className="flex min-h-[70vh] w-full items-center justify-center p-6">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Link ungültig oder abgelaufen</CardTitle>
            </CardHeader>
            <CardContent>
              <button
                type="button"
                className="underline"
                onClick={() => navigate(routes.passwordResetRequest())}
              >
                Einen neuen Link anfordern
              </button>
            </CardContent>
          </Card>
        </div>
      </>
    )
  }

  return (
    <>
      <Metadata title="Passwort zurücksetzen" description="Passwort zurücksetzen" />
      <div className="flex min-h-[70vh] w-full items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Neues Passwort festlegen</CardTitle>
          </CardHeader>
          <CardContent>
            {status === 'success' ? (
              <div className="space-y-5">
                <p>Dein Passwort wurde erfolgreich geändert.</p>
                <Button onClick={() => navigate(routes.login())} className="w-full">
                  Zur Anmeldung
                </Button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={onSubmit}>
                <Input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Neues Passwort"
                  aria-label="Neues Passwort"
                />
                <Input
                  type="password"
                  required
                  minLength={8}
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                  placeholder="Passwort bestätigen"
                  aria-label="Passwort bestätigen"
                />
                {status === 'error' && (
                  <p className="text-sm text-destructive">{message}</p>
                )}
                <Button type="submit" disabled={status === 'loading'} className="w-full">
                  {status === 'loading' ? 'Wird gespeichert...' : 'Passwort ändern'}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}

export default PasswordResetPage
