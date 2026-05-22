import type { SubmissionVerdict } from "@prisma/client";
export type ProblemTestCase = {
    stdin: string;
    expected: string;
};
export type SampleTestRow = {
    index: number;
    passed: boolean;
    stdin: string;
    expected: string;
    actual: string;
    stderr: string;
    runtime: number;
    memory: number;
    exitCode: number;
    timedOut: boolean;
};
export type JudgeResult = {
    verdict: SubmissionVerdict;
    runtime: number;
    memory: number;
    passed: number;
    total: number;
    samples: SampleTestRow[];
};
export declare function parseProblemExamples(raw: unknown): ProblemTestCase[];
export declare function loadProblemTests(problemId: string): Promise<ProblemTestCase[]>;
export declare function runSampleTests(input: {
    language: string;
    sourceCode: string;
    tests: ProblemTestCase[];
}): Promise<SampleTestRow[]>;
export declare function judgeSubmission(input: {
    language: string;
    sourceCode: string;
    tests: ProblemTestCase[];
}): Promise<JudgeResult>;
//# sourceMappingURL=judge.service.d.ts.map