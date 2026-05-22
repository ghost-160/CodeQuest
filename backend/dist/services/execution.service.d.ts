import { ExecutionError, type ExecutionRunResult } from "./execution/execution.service.js";
import { type JudgeResult, type ProblemTestCase, type SampleTestRow } from "./execution/judge.service.js";
export { ExecutionError };
export type ExecuteResult = {
    stdout: string;
    stderr: string;
    runtime: number;
    memory: number;
    exitCode: number;
};
export declare function executeSource(input: {
    language: string;
    sourceCode: string;
    stdin?: string;
}): Promise<ExecuteResult>;
/** Back-compat shape used by POST /execution/run */
export declare function runUserCodeLegacy(input: {
    language: string;
    code: string;
    stdin: string;
}): Promise<{
    success: boolean;
    stdout: string;
    stderr: string;
    executionTime: number;
    timedOut: boolean;
}>;
export declare function executeSampleTests(input: {
    language: string;
    sourceCode: string;
    problemId: string;
}): Promise<{
    results: SampleTestRow[];
    passed: number;
    total: number;
}>;
export declare function judgeProblemSubmission(input: {
    language: string;
    sourceCode: string;
    problemId: string;
}): Promise<JudgeResult>;
export type { ExecutionRunResult, JudgeResult, ProblemTestCase, SampleTestRow };
//# sourceMappingURL=execution.service.d.ts.map