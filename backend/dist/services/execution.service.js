import { ExecutionError, runUserCode, } from "./execution/execution.service.js";
import { judgeSubmission, loadProblemTests, runSampleTests, } from "./execution/judge.service.js";
export { ExecutionError };
export async function executeSource(input) {
    const run = await runUserCode({
        language: input.language,
        code: input.sourceCode,
        stdin: input.stdin ?? "",
    });
    const stderr = run.stderr.trim() || (run.exitCode !== 0 ? "Execution failed" : run.stderr);
    return {
        stdout: run.stdout,
        stderr,
        runtime: run.executionTime,
        memory: run.memory,
        exitCode: run.exitCode,
    };
}
/** Back-compat shape used by POST /execution/run */
export async function runUserCodeLegacy(input) {
    const run = await runUserCode(input);
    return {
        success: run.success,
        stdout: run.stdout,
        stderr: run.stderr,
        executionTime: run.executionTime,
        timedOut: run.timedOut,
    };
}
export async function executeSampleTests(input) {
    const tests = await loadProblemTests(input.problemId);
    const results = await runSampleTests({
        language: input.language,
        sourceCode: input.sourceCode,
        tests,
    });
    const passed = results.filter((r) => r.passed).length;
    return { results, passed, total: tests.length };
}
export async function judgeProblemSubmission(input) {
    const tests = await loadProblemTests(input.problemId);
    return judgeSubmission({
        language: input.language,
        sourceCode: input.sourceCode,
        tests,
    });
}
//# sourceMappingURL=execution.service.js.map