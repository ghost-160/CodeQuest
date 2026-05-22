import { prisma } from "../../lib/prisma.js";
import { runUserCode, ExecutionError } from "./execution.service.js";
import { normalizeExecutionLanguage } from "./language-config.js";
function normalizeOutput(text) {
    return text.trim().replace(/\r\n/g, "\n");
}
function outputsMatch(actual, expected) {
    return normalizeOutput(actual) === normalizeOutput(expected);
}
function isCompilationFailure(stderr, exitCode) {
    if (exitCode === 0)
        return false;
    const s = stderr.toLowerCase();
    return (s.includes("error:") &&
        (s.includes("gcc") ||
            s.includes("g++") ||
            s.includes("javac") ||
            s.includes("syntax") ||
            s.includes("compilation")));
}
export function parseProblemExamples(raw) {
    if (!Array.isArray(raw))
        return [];
    const out = [];
    for (const row of raw) {
        if (!row || typeof row !== "object")
            continue;
        const o = row;
        const expected = typeof o.output === "string"
            ? o.output
            : typeof o.expected === "string"
                ? o.expected
                : "";
        const stdin = typeof o.stdin === "string"
            ? o.stdin
            : typeof o.input === "string"
                ? o.input
                : "";
        if (expected)
            out.push({ stdin, expected });
    }
    return out;
}
export async function loadProblemTests(problemId) {
    const problem = await prisma.problem.findFirst({
        where: { id: problemId, isPublished: true },
        select: { examples: true, testCases: { where: { isHidden: false } } },
    });
    if (!problem)
        return [];
    const fromExamples = parseProblemExamples(problem.examples);
    const fromDb = problem.testCases.map((t) => ({
        stdin: t.input,
        expected: t.expected,
    }));
    return [...fromExamples, ...fromDb];
}
export async function runSampleTests(input) {
    const rows = [];
    for (let i = 0; i < input.tests.length; i++) {
        const test = input.tests[i];
        try {
            const run = await runUserCode({
                language: input.language,
                code: input.sourceCode,
                stdin: test.stdin,
            });
            const actual = run.stdout;
            const passed = run.success && !run.timedOut && outputsMatch(actual, test.expected);
            rows.push({
                index: i,
                passed,
                stdin: test.stdin,
                expected: test.expected,
                actual,
                stderr: run.stderr,
                runtime: run.executionTime,
                memory: run.memory,
                exitCode: run.exitCode,
                timedOut: run.timedOut,
            });
            if (run.timedOut || !run.success)
                break;
        }
        catch (err) {
            const msg = err instanceof ExecutionError
                ? err.message
                : err instanceof Error
                    ? err.message
                    : "Execution failed";
            rows.push({
                index: i,
                passed: false,
                stdin: test.stdin,
                expected: test.expected,
                actual: "",
                stderr: msg,
                runtime: 0,
                memory: 0,
                exitCode: 1,
                timedOut: false,
            });
            break;
        }
    }
    return rows;
}
export async function judgeSubmission(input) {
    if (!normalizeExecutionLanguage(input.language)) {
        throw new ExecutionError("Unsupported language. Use javascript, python, c, cpp, or java.", 400, "UNSUPPORTED_LANGUAGE");
    }
    if (input.tests.length === 0) {
        return {
            verdict: "WRONG_ANSWER",
            runtime: 0,
            memory: 0,
            passed: 0,
            total: 0,
            samples: [],
        };
    }
    const samples = await runSampleTests(input);
    let maxRuntime = 0;
    let maxMemory = 0;
    let passed = 0;
    let verdict = "ACCEPTED";
    for (const row of samples) {
        maxRuntime = Math.max(maxRuntime, row.runtime);
        maxMemory = Math.max(maxMemory, row.memory);
        if (row.passed) {
            passed++;
            continue;
        }
        if (row.timedOut || row.stderr.toLowerCase().includes("timeout")) {
            verdict = "TIME_LIMIT_EXCEEDED";
        }
        else if (isCompilationFailure(row.stderr, row.exitCode)) {
            verdict = "COMPILATION_ERROR";
        }
        else if (row.exitCode !== 0) {
            verdict = "RUNTIME_ERROR";
        }
        else {
            verdict = "WRONG_ANSWER";
        }
        break;
    }
    if (verdict === "ACCEPTED" && passed < input.tests.length) {
        verdict = "WRONG_ANSWER";
    }
    return {
        verdict,
        runtime: maxRuntime,
        memory: maxMemory,
        passed,
        total: input.tests.length,
        samples,
    };
}
//# sourceMappingURL=judge.service.js.map