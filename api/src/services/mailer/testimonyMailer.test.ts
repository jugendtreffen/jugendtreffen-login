import { sendRawBrevoEmail } from 'src/lib/brevoMailer'

import { sendTestimonyEmail } from './mailer'

jest.mock('src/lib/brevoMailer', () => ({
  sendRawBrevoEmail: jest.fn().mockResolvedValue({ messageId: 'm1' }),
  sendTemplateBrevoEmail: jest.fn(),
}))

describe('sendTestimonyEmail', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('sends the report to the organizers and escapes HTML content', async () => {
    await sendTestimonyEmail({
      message: '<script>alert("x")</script>\nEine schöne Erfahrung.',
      name: 'Alex & Sam',
      email: 'alex@example.com',
    })

    expect(sendRawBrevoEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'info@jugendtreffen.at',
        replyTo: 'alex@example.com',
        subject: 'Neue Erfahrung zum Jugendtreffen',
        text: expect.stringContaining('<script>alert("x")</script>'),
        html: expect.stringContaining(
          '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'
        ),
      })
    )
  })

  it('supports anonymous submissions', async () => {
    await sendTestimonyEmail({ message: 'Eine anonyme Erfahrung.' })

    expect(sendRawBrevoEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'info@jugendtreffen.at',
        replyTo: undefined,
        text: expect.stringContaining('Name: Anonym'),
        html: expect.stringContaining('Name:</strong> Anonym'),
      })
    )
  })
})
