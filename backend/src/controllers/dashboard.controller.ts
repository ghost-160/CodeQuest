import type { Request, Response } from "express"

import { sendError, sendOk } from "../lib/http.js"
import { getDashboardBundle } from "../services/dashboard.service.js"

export async function getDashboard(req: Request, res: Response): Promise<void> {
  const user = res.locals.authUser
  if (!user) {
    sendError(res, "Not authenticated", 401, { code: "UNAUTHORIZED" })
    return
  }

  const bundle = await getDashboardBundle(user.id)
  sendOk(res, bundle)
}
