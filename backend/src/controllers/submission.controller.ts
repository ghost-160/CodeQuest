import type { Request, Response } from "express"

import { sendError, sendOk } from "../lib/http.js"
import { createSubmission } from "../services/submission.service.js"

export async function postSubmission(req: Request, res: Response): Promise<void> {
  const user = res.locals.authUser
  if (!user) {
    sendError(res, "Not authenticated", 401, { code: "UNAUTHORIZED" })
    return
  }

  const row = await createSubmission({
    userId: user.id,
    problemId: req.body.problemId,
    language: req.body.language,
    code: req.body.code,
  })

  if (!row) {
    sendError(res, "Problem not found", 404, { code: "NOT_FOUND" })
    return
  }

  sendOk(
    res,
    {
      submission: {
        id: row.id,
        status: row.status,
        language: row.language,
        createdAt: row.createdAt,
        problem: row.problem,
      },
    },
    201
  )
}
