import type { Request, Response } from "express"

import { sendError, sendOk } from "../lib/http.js"
import {
  getPublishedProblemBySlug,
  listPublishedProblemsWithSolved,
} from "../services/problem.service.js"

export async function listProblems(req: Request, res: Response): Promise<void> {
  const userId = res.locals.authUser?.id
  const problems = await listPublishedProblemsWithSolved(userId)
  sendOk(res, { problems })
}

export async function getProblem(req: Request, res: Response): Promise<void> {
  const raw = req.params["slug"]
  const slug = Array.isArray(raw) ? raw[0] : raw
  if (!slug) {
    sendError(res, "Missing slug", 400, { code: "BAD_REQUEST" })
    return
  }
  const problem = await getPublishedProblemBySlug(slug)
  if (!problem) {
    sendError(res, "Problem not found", 404, { code: "NOT_FOUND" })
    return
  }
  sendOk(res, { problem })
}
