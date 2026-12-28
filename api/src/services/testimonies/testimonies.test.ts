import { sendTestimonyEmail } from 'src/services/mailer/mailer'

import { submitTestimony } from './testimonies'

jest.mock('src/services/mailer/mailer', () => ({
  sendTestimonyEmail: jest.fn().mockResolvedValue({ messageId: 'm1' }),
}))

describe('submitTestimony', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('sends a validated submission and does not store it', async () => {
    await expect(
      submitTestimony({
        input: {
          message: '  Das Treffen hat mich sehr bewegt.  ',
          name: '  Alex  ',
          email: '  alex@example.com  ',
          website: '',
        },
      })
    ).resolves.toBe(true)

    expect(sendTestimonyEmail).toHaveBeenCalledWith({
      message: 'Das Treffen hat mich sehr bewegt.',
      name: 'Alex',
      email: 'alex@example.com',
    })
  })

  it('rejects an invalid message without sending an email', async () => {
    await expect(
      submitTestimony({
        input: { message: 'Zu kurz', name: null, email: null, website: '' },
      })
    ).rejects.toThrow('zwischen 10 und 5000 Zeichen')

    expect(sendTestimonyEmail).not.toHaveBeenCalled()
  })

  it('rejects an invalid optional email address', async () => {
    await expect(
      submitTestimony({
        input: {
          message: 'Ein ausreichend langer Bericht.',
          name: null,
          email: 'keine-adresse',
          website: '',
        },
      })
    ).rejects.toThrow('gültige E-Mail-Adresse')

    expect(sendTestimonyEmail).not.toHaveBeenCalled()
  })

  it('silently accepts honeypot submissions without sending them', async () => {
    await expect(
      submitTestimony({
        input: {
          message: 'Automatisierte Nachricht',
          name: null,
          email: null,
          website: 'filled-in-by-bot',
        },
      })
    ).resolves.toBe(true)

    expect(sendTestimonyEmail).not.toHaveBeenCalled()
  })
})
