import type { SubmissionStatus } from "@prisma/client"

import { prisma } from "../lib/prisma.js"

export async function createSubmission(input: {
  userId: string
  problemId: string
  language: string
  code: string
}) {
  const problem = await prisma.problem.findFirst({
    where: { id: input.problemId, isPublished: true },
    select: { id: true },
  })
  if (!problem) return null

  return prisma.submission.create({
    data: {
      userId: input.userId,
      problemId: input.problemId,
      language: input.language,
      code: input.code,
      status: "PENDING",
    },
    include: {
      problem: {
        select: { slug: true, title: true, difficulty: true },
      },
    },
  })
}

export async function listSubmissionsForUser(
  userId: string,
  take = 20
): Promise<
  Array<{
    id: string
    status: SubmissionStatus
    language: string
    createdAt: Date
    passedTests: number | null
    totalTests: number | null
    problem: { slug: string; title: string; difficulty: string }
  }>
> {
  return prisma.submission.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take,
    select: {
      id: true,
      status: true,
      language: true,
      createdAt: true,
      passedTests: true,
      totalTests: true,
      problem: {
        select: { slug: true, title: true, difficulty: true },
      },
    },
  })
}

export async function listSolvedProblemsForUser(userId: string, take = 12) {
  const accepted = await prisma.submission.findMany({
    where: { userId, status: "ACCEPTED" },
    orderBy: { createdAt: "desc" },
    distinct: ["problemId"],
    take,
    select: {
      createdAt: true,
      problem: {
        select: {
          slug: true,
          title: true,
          difficulty: true,
          tags: true,
        },
      },
    },
  })
  return accepted
}
