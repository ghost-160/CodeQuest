import { prisma } from "../lib/prisma.js";
export async function listPublishedProblems() {
    return prisma.problem.findMany({
        where: { isPublished: true },
        orderBy: [{ difficulty: "asc" }, { title: "asc" }],
        select: {
            id: true,
            slug: true,
            title: true,
            difficulty: true,
            tags: true,
            updatedAt: true,
        },
    });
}
export async function listPublishedProblemsWithSolved(userId) {
    const problems = await listPublishedProblems();
    if (!userId) {
        return problems.map((p) => ({ ...p, solved: false }));
    }
    const solvedRows = await prisma.submission.findMany({
        where: { userId, verdict: "ACCEPTED" },
        distinct: ["problemId"],
        select: { problemId: true },
    });
    const solvedIds = new Set(solvedRows.map((r) => r.problemId));
    return problems.map((p) => ({
        ...p,
        solved: solvedIds.has(p.id),
    }));
}
export async function getPublishedProblemBySlug(slug) {
    return prisma.problem.findFirst({
        where: { slug, isPublished: true },
        select: {
            id: true,
            slug: true,
            title: true,
            description: true,
            difficulty: true,
            examples: true,
            starterCode: true,
            tags: true,
            updatedAt: true,
        },
    });
}
//# sourceMappingURL=problem.service.js.map