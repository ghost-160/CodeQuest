import type { RequestHandler } from "express"
import type { z } from "zod"

import { sendValidationError } from "../lib/http.js"

export function validateBody<T>(schema: z.ZodType<T>): RequestHandler {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body)
    if (!parsed.success) {
      const fields: Record<string, string[]> = {}
      for (const issue of parsed.error.issues) {
        const path = issue.path.length ? issue.path.join(".") : "_root"
        if (!fields[path]) fields[path] = []
        fields[path].push(issue.message)
      }
      sendValidationError(res, fields)
      return
    }
    req.body = parsed.data
    next()
  }
}
