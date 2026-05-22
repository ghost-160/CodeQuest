export declare function listPublishedProblems(): Promise<{
    id: string;
    updatedAt: Date;
    title: string;
    slug: string;
    difficulty: import("@prisma/client").$Enums.Difficulty;
    tags: string[];
}[]>;
export declare function listPublishedProblemsWithSolved(userId: string | undefined): Promise<{
    solved: boolean;
    id: string;
    updatedAt: Date;
    title: string;
    slug: string;
    difficulty: import("@prisma/client").$Enums.Difficulty;
    tags: string[];
}[]>;
export declare function getPublishedProblemBySlug(slug: string): Promise<{
    id: string;
    updatedAt: Date;
    title: string;
    description: string;
    slug: string;
    difficulty: import("@prisma/client").$Enums.Difficulty;
    tags: string[];
    starterCode: string;
    examples: import("@prisma/client/runtime/library").JsonValue;
} | null>;
//# sourceMappingURL=problem.service.d.ts.map