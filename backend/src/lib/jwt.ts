import { SignJWT, jwtVerify } from "jose"

import { env } from "../config/env.js"
import { ACCESS_TOKEN_TTL_SEC } from "./constants.js"

export type AccessTokenClaims = {
  sub: string
  email: string
  role: string
  sid: string
}

function getEncodedSecret(): Uint8Array | null {
  const secret = env.JWT_SECRET
  if (!secret || secret.length < 32) return null
  return new TextEncoder().encode(secret)
}

export async function signAccessToken(claims: {
  userId: string
  email: string
  role: string
  sessionId: string
}): Promise<string | null> {
  const key = getEncodedSecret()
  if (!key) return null

  return new SignJWT({
    email: claims.email,
    role: claims.role,
    sid: claims.sessionId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(claims.userId)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_TTL_SEC}s`)
    .sign(key)
}

export async function verifyAccessToken(
  token: string | undefined
): Promise<AccessTokenClaims | null> {
  if (!token) return null
  const key = getEncodedSecret()
  if (!key) return null
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    })
    const sub = payload.sub
    const email = payload.email
    const role = payload.role
    const sid = payload.sid
    if (
      typeof sub !== "string" ||
      typeof email !== "string" ||
      typeof role !== "string" ||
      typeof sid !== "string"
    ) {
      return null
    }
    return { sub, email, role, sid }
  } catch {
    return null
  }
}
