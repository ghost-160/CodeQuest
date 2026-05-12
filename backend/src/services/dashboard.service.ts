import { prisma } from "../lib/prisma.js"

export async function getDashboardBundle(userId: string) {
  const [stats, streak, achievements, recentSubmissions, solvedProblems] =
    await Promise.all([
      prisma.userStats.findUnique({ where: { userId } }),
      prisma.streak.findUnique({ where: { userId } }),
      prisma.userAchievement.findMany({
        where: { userId },
        orderBy: { earnedAt: "desc" },
        take: 12,
        select: {
          earnedAt: true,
          achievement: {
            select: { key: true, name: true, description: true, xpReward: true },
          },
        },
      }),
      prisma.submission.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 8,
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
      }),
      prisma.submission.findMany({
        where: { userId, status: "ACCEPTED" },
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
    ])

  const distinctAccepted = await prisma.submission.groupBy({
    by: ["problemId"],
    where: { userId, status: "ACCEPTED" },
    _count: true,
  })

  return {
    stats: {
      totalXp: stats?.totalXp ?? 0,
      problemsSolved: distinctAccepted.length,
    },
    streak: {
      currentStreak: streak?.currentStreak ?? 0,
      longestStreak: streak?.longestStreak ?? 0,
      lastActivityDate: streak?.lastActivityDate ?? null,
    },
    achievements,
    recentSubmissions,
    solvedProblems,
  }
}
