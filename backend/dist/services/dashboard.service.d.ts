export declare function getDashboardBundle(userId: string): Promise<{
    stats: {
        totalXp: number;
        problemsSolved: number;
    };
    streak: {
        currentStreak: number;
        longestStreak: number;
        lastActivityDate: null;
    };
    achievements: Array<{
        earnedAt: string;
        achievement: {
            key: string;
            name: string;
            description: string;
            xpReward: number;
        };
    }>;
    recentSubmissions: {
        id: string;
        status: string;
        language: string;
        runtime: number | null;
        memory: number | null;
        createdAt: Date;
        passedTests: null;
        totalTests: null;
        problem: {
            title: string;
            slug: string;
            difficulty: import("@prisma/client").$Enums.Difficulty;
        };
    }[];
    solvedProblems: {
        createdAt: Date;
        problem: {
            title: string;
            slug: string;
            difficulty: import("@prisma/client").$Enums.Difficulty;
            tags: string[];
        };
    }[];
}>;
//# sourceMappingURL=dashboard.service.d.ts.map