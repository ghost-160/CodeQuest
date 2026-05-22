import { prisma } from "../lib/prisma.js";
import { verdictToApiStatus } from "./submission.service.js";
export async function getDashboardBundle(userId) {
    const [stats, recentSubmissions, solvedProblems] = await Promise.all([
        prisma.userStats.findUnique({ where: { userId } }),
        prisma.submission.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" },
            take: 8,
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
        }),
        prisma.submission.findMany({
            where: { userId, verdict: "ACCEPTED" },
            orderBy: { createdAt: "desc" },
            distinct: ["problemId"],
            take: 8,
            select: {
                createdAt: true,
                problem: {
                    select: { slug: true, title: true, difficulty: true, tags: true },
                },
            },
        }),
    ]);
    const distinctAccepted = await prisma.submission.groupBy({
        by: ["problemId"],
        where: { userId, verdict: "ACCEPTED" },
        _count: true,
    });
    return {
        stats: {
            totalXp: stats?.xp ?? 0,
            problemsSolved: distinctAccepted.length,
        },
        streak: {
            currentStreak: stats?.streak ?? 0,
            longestStreak: stats?.streak ?? 0,
            lastActivityDate: null,
        },
        achievements: [],
        recentSubmissions: recentSubmissions.map((s) => ({
            id: s.id,
            status: verdictToApiStatus(s.verdict),
            language: s.language,
            runtime: s.runtime,
            memory: s.memory,
            createdAt: s.createdAt,
            passedTests: null,
            totalTests: null,
            problem: s.problem,
        })),
        solvedProblems,
    };
}
//# sourceMappingURL=dashboard.service.js.map