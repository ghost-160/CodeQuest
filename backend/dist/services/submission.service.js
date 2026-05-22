import { prisma } from "../lib/prisma.js";
import { judgeProblemSubmission } from "./execution.service.js";
export async function createSubmission(input) {
    const problem = await prisma.problem.findFirst({
        where: { id: input.problemId, isPublished: true },
        select: { id: true },
    });
    if (!problem)
        return null;
    const judged = await judgeProblemSubmission({
        problemId: input.problemId,
        language: input.language,
        sourceCode: input.sourceCode,
    });
    return prisma.submission.create({
        data: {
            userId: input.userId,
            problemId: input.problemId,
            language: input.language,
            sourceCode: input.sourceCode,
            verdict: judged.verdict,
            runtime: judged.runtime,
            memory: judged.memory,
        },
        include: {
            problem: {
                select: { slug: true, title: true, difficulty: true },
            },
        },
    });
}
export async function listSubmissionsForUser(userId, take = 20) {
    return prisma.submission.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take,
        select: {
            id: true,
            verdict: true,
            language: true,
            runtime: true,
            memory: true,
            createdAt: true,
            problem: {
                select: { slug: true, title: true, difficulty: true },
            },
        },
    });
}
export async function listSolvedProblemsForUser(userId, take = 12) {
    const accepted = await prisma.submission.findMany({
        where: { userId, verdict: "ACCEPTED" },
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
    });
    return accepted;
}
export function verdictToApiStatus(verdict) {
    return verdict;
}
//# sourceMappingURL=submission.service.js.map