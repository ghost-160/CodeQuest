import type { Session, User } from "@prisma/client"

import { prisma } from "../lib/prisma.js"
import { REFRESH_TOKEN_TTL_MS } from "../lib/constants.js"
import { hashOpaqueToken } from "../lib/token-hash.js"

export type SessionWithUser = Session & { user: User }

export async function createUserSession(params: {
  userId: string
  refreshToken: string
  userAgent?: string | null
  ipAddress?: string | null
}): Promise<Session> {
  const refreshHash = hashOpaqueToken(params.refreshToken)
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS)

  return prisma.session.create({
    data: {
      userId: params.userId,
      refreshHash,
      userAgent: params.userAgent ?? undefined,
      ipAddress: params.ipAddress ?? undefined,
      expiresAt,
    },
  })
}

export async function findSessionByRefreshToken(
  refreshToken: string
): Promise<SessionWithUser | null> {
  const refreshHash = hashOpaqueToken(refreshToken)
  const session = await prisma.session.findFirst({
    where: {
      refreshHash,
      expiresAt: { gt: new Date() },
    },
    include: { user: true },
  })
  return session
}

export async function rotateSessionRefresh(
  sessionId: string,
  newRefreshToken: string
): Promise<Session> {
  const refreshHash = hashOpaqueToken(newRefreshToken)
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS)
  return prisma.session.update({
    where: { id: sessionId },
    data: {
      refreshHash,
      expiresAt,
      updatedAt: new Date(),
    },
  })
}

export async function deleteSessionByRefreshToken(
  refreshToken: string
): Promise<void> {
  const refreshHash = hashOpaqueToken(refreshToken)
  await prisma.session.deleteMany({ where: { refreshHash } })
}
