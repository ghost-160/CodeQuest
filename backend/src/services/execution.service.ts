import {
  ExecutionError,
  runUserCode,
  type ExecutionRunResult,
} from "./execution/execution.service.js"
import {
  judgeSubmission,
  loadProblemTests,
  runSampleTests,
  type JudgeResult,
  type ProblemTestCase,
  type SampleTestRow,
} from "./execution/judge.service.js"

export { ExecutionError }

export type ExecuteResult = {
  stdout: string
  stderr: string
  runtime: number
  memory: number
  exitCode: number
}

export async function executeSource(input: {
  language: string
  sourceCode: string
  stdin?: string
}): Promise<ExecuteResult> {
  const run = await runUserCode({
    language: input.language,
    code: input.sourceCode,
    stdin: input.stdin ?? "",
  })
  const stderr =
    run.stderr.trim() || (run.exitCode !== 0 ? "Execution failed" : run.stderr)
  return {
    stdout: run.stdout,
    stderr,
    runtime: run.executionTime,
    memory: run.memory,
    exitCode: run.exitCode,
  }
}

/** Back-compat shape used by POST /execution/run */
export async function runUserCodeLegacy(input: {
  language: string
  code: string
  stdin: string
}): Promise<{
  success: boolean
  stdout: string
  stderr: string
  executionTime: number
  timedOut: boolean
}> {
  const run = await runUserCode(input)
  return {
    success: run.success,
    stdout: run.stdout,
    stderr: run.stderr,
    executionTime: run.executionTime,
    timedOut: run.timedOut,
  }
}

export async function executeSampleTests(input: {
  language: string
  sourceCode: string
  problemId: string
}): Promise<{ results: SampleTestRow[]; passed: number; total: number }> {
  const tests = await loadProblemTests(input.problemId)
  const results = await runSampleTests({
    language: input.language,
    sourceCode: input.sourceCode,
    tests,
  })
  const passed = results.filter((r) => r.passed).length
  return { results, passed, total: tests.length }
}

export async function judgeProblemSubmission(input: {
  language: string
  sourceCode: string
  problemId: string
}): Promise<JudgeResult> {
  const tests = await loadProblemTests(input.problemId)
  return judgeSubmission({
    language: input.language,
    sourceCode: input.sourceCode,
    tests,
  })
}

export type { ExecutionRunResult, JudgeResult, ProblemTestCase, SampleTestRow }
