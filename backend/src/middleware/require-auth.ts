import type { RequestHandler } from "express"

import { sendError } from "../lib/http.js"
import { resolveUserFromRequest } from "../services/auth.service.js"

export const requireAuth: RequestHandler = async (req, res, next) => {
  try {
    const user = await resolveUserFromRequest(req, res)
    if (!user) {
      sendError(res, "Not authenticated", 401, { code: "UNAUTHORIZED" })
      return
    }
    res.locals.authUser = user
    next()
  } catch (err) {
    next(err)
  }
}
