import type { Request, Response } from "express"

import { sendError } from "../lib/http.js"

/**
 * Reserved for the sandbox / judge worker. Returns a structured unavailable response
 * until the execution engine is wired.
 */
export function postRun(_req: Request, res: Response): void {
  sendError(
    res,
    "Code execution service is not available yet.",
    503,
    { code: "EXECUTION_UNAVAILABLE" }
  )
}
