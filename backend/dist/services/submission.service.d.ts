import type { SubmissionVerdict } from "@prisma/client";
export declare function createSubmission(input: {
    userId: string;
    problemId: string;
    language: string;
    sourceCode: string;
}): Promise<({
    problem: {
        title: string;
        slug: string;
        difficulty: import("@prisma/client").$Enums.Difficulty;
    };
} & {
    id: string;
    createdAt: Date;
    userId: string;
    problemId: string;
    language: string;
    sourceCode: string;
    verdict: import("@prisma/client").$Enums.SubmissionVerdict;
    runtime: number | null;
    memory: number | null;
}) | null>;
export declare function listSubmissionsForUser(userId: string, take?: number): Promise<{
    id: string;
    createdAt: Date;
    language: string;
    verdict: import("@prisma/client").$Enums.SubmissionVerdict;
    runtime: number | null;
    memory: number | null;
    problem: {
        title: string;
        slug: string;
        difficulty: import("@prisma/client").$Enums.Difficulty;
    };
}[]>;
export declare function listSolvedProblemsForUser(userId: string, take?: number): Promise<{
    createdAt: Date;
    problem: {
        title: string;
        slug: string;
        difficulty: import("@prisma/client").$Enums.Difficulty;
        tags: string[];
    };
}[]>;
export declare function verdictToApiStatus(verdict: SubmissionVerdict): string;
//# sourceMappingURL=submission.service.d.ts.map