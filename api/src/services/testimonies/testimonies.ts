import type { MutationResolvers } from 'types/graphql'

import { logger } from 'src/lib/logger'
import { sendTestimonyEmail } from 'src/services/mailer/mailer'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_MESSAGE_LENGTH = 5000

export const submitTestimony: MutationResolvers['submitTestimony'] = async ({
  input,
}) => {
  if (input.website?.trim()) {
    return true
  }

  const message = input.message.trim()
  const name = input.name?.trim() || null
  const email = input.email?.trim() || null

  if (message.length < 10 || message.length > MAX_MESSAGE_LENGTH) {
    throw new Error(
      'Der Erfahrungsbericht muss zwischen 10 und 5000 Zeichen lang sein.'
    )
  }
  if (name && name.length > 120) {
    throw new Error('Der Name darf höchstens 120 Zeichen lang sein.')
  }
  if (email && (email.length > 254 || !EMAIL_PATTERN.test(email))) {
    throw new Error('Bitte gib eine gültige E-Mail-Adresse ein.')
  }

  await sendTestimonyEmail({ message, name, email })
  logger.info('A testimony was submitted')
  return true
}
