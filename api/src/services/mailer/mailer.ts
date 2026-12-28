import { sendRawBrevoEmail, sendTemplateBrevoEmail } from 'src/lib/brevoMailer'

export type WelcomeEmailInput = {
  to: string
  name: string
  participantId: string
}

export async function sendRegistrationConfirmation(input: WelcomeEmailInput) {
  const registrationTemplateId = 4
  const registrationSubject = 'Du wurdest erfolgreich Registriert!'

  return sendTemplateBrevoEmail({
    to: input.to,
    templateId: registrationTemplateId,
    subject: registrationSubject,
    params: {
      summary_url: `https://login.jugendtreffen.at/register-success/${input.participantId}`,
    },
  })
}

export type TestimonyEmailInput = {
  message: string
  name?: string | null
  email?: string | null
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }

    return entities[character]
  })

export async function sendTestimonyEmail(input: TestimonyEmailInput) {
  const name = input.name?.trim() || 'Anonym'
  const email = input.email?.trim() || undefined
  const message = input.message.trim()

  return sendRawBrevoEmail({
    to: 'info@jugendtreffen.at',
    subject: 'Neue Erfahrung zum Jugendtreffen',
    replyTo: email,
    text: `Neue Erfahrung zum Jugendtreffen\n\nName: ${name}\nE-Mail: ${email ?? 'Nicht angegeben'}\n\nErfahrung:\n${message}`,
    html: `
      <h2>Neue Erfahrung zum Jugendtreffen</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>E-Mail:</strong> ${
        email ? escapeHtml(email) : 'Nicht angegeben'
      }</p>
      <p><strong>Erfahrung:</strong></p>
      <p>${escapeHtml(message).replace(/\r?\n/g, '<br>')}</p>
    `,
  })
}
