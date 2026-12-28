import type {
  MutationResolvers,
  PresenceRelationResolvers,
  QueryResolvers,
} from 'types/graphql'

import { requireAuth } from 'src/lib/auth'
import { db } from 'src/lib/db'
import {logger} from "src/lib/logger";

export const presences: QueryResolvers['presences'] = () => {
  requireAuth({ roles: ['admin'] })
  return db.presence.findMany()
}

export const presencesByDate: QueryResolvers['presencesByDate'] = ({ date }) => {
  console.log("date: ", date)
  return db.presence.findMany({
    where: { date },
  })
}

export const presencesByParticipant: QueryResolvers['presencesByParticipant'] = ({ participantId }) => {
  return db.presence.findMany({
    where: { participantId },
  })
}

export const createPresence: MutationResolvers['createPresence'] = async ({
  input,
}) => {
  logger.info(`user ${context.currentUser?.email ?? ''} created presence for ${input.participantId} on ${input.date}`)
  return db.presence.create({
    data: {
      participantId: input.participantId,
      date: input.date,
      eventId: input.eventId,
    },
  })
}

export const updatePresence: MutationResolvers['updatePresence'] = ({
  id,
  input,
}) => {
  logger.info(`user ${context.currentUser.email} updating presence with id ${id}`)
  try {
    return db.presence.update({
      data: input,
      where: { id },
    })
  } catch (error) {
    logger.error(error)
  }
}

export const deletePresence: MutationResolvers['deletePresence'] = ({ id }) => {
  logger.info(`user ${context.currentUser.email} deleting presence with id ${id}`)
  return db.presence.delete({
    where: { id },
  })
}

export const Presence: PresenceRelationResolvers = {
  event: (_obj, { root }) => {
    return db.presence.findUnique({ where: { id: root?.id } }).event()
  },
}
