import { z } from "zod"

export const createSubmissionSchema = z.object({
  problemId: z.string().min(1, "problemId is required"),
  language: z.string().min(1, "language is required").max(64),
  code: z.string().min(1, "code is required").max(512_000),
})

export const executionRunSchema = z.object({
  submissionId: z.string().min(1).optional(),
  problemId: z.string().min(1).optional(),
  language: z.string().min(1).max(64).optional(),
  code: z.string().max(512_000).optional(),
})
