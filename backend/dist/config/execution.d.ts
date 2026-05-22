export declare const executionConfig: {
    /** When false, POST /execution/run returns 503 without invoking Docker. */
    readonly enabled: boolean;
    readonly dockerBinary: string;
    /** Wall-clock cap for the docker CLI process (ms). */
    readonly timeoutMs: number;
    readonly memoryLimit: string;
    readonly cpus: number;
    readonly pidsLimit: number;
    readonly tmpfsSize: string;
    readonly imageJavascript: string;
    readonly imagePython: string;
    readonly imageCpp: string;
    readonly imageJava: string;
};
/** Approximate memory budget in bytes (from EXECUTION_MEMORY, e.g. 128m). */
export declare function executionMemoryBudgetBytes(): number;
//# sourceMappingURL=execution.d.ts.map