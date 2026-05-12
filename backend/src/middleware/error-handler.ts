import type { ErrorRequestHandler } from "express"

import { sendError } from "../lib/http.js"

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error("[api]", err)
  sendError(res, "Something went wrong", 500, { code: "INTERNAL" })
}
