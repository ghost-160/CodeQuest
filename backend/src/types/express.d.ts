import type { PublicUser } from "../services/auth.service.js"

declare global {
  namespace Express {
    interface Locals {
      authUser?: PublicUser
    }
  }
}

export {}
