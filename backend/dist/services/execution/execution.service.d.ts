export declare class ExecutionError extends Error {
    readonly status: number;
    readonly code: string;
    constructor(message: string, status: number, code: string);
}
export type ExecutionRunResult = {
    success: boolean;
    stdout: string;
    stderr: string;
    executionTime: number;
    timedOut: boolean;
    exitCode: number;
    memory: number;
};
/** Ensure failed runs always surface a stderr message to the client. */
export declare function ensureExecutionStderr(stderr: string, success: boolean, timedOut: boolean): string;
export declare function runUserCode(input: {
    language: string;
    code: string;
    stdin: string;
}): Promise<ExecutionRunResult>;
//# sourceMappingURL=execution.service.d.ts.map