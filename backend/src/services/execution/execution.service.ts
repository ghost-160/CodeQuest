import {
  executionConfig,
  executionMemoryBudgetBytes,
} from "../../config/execution.js"
import { cleanupExecutionWorkspace } from "./cleanup.js"
import { runDockerIsolated } from "./docker-runner.js"
import {
  getLanguageDefinition,
  normalizeExecutionLanguage,
} from "./language-config.js"
import {
  createExecutionWorkspace,
  writeUserSourceFile,
} from "./workspace-manager.js"

export class ExecutionError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code: string
  ) {
    super(message)
    this.name = "ExecutionError"
  }
}

export type ExecutionRunResult = {
  success: boolean
  stdout: string
  stderr: string
  executionTime: number
  timedOut: boolean
  exitCode: number
  memory: number
}

/** Ensure failed runs always surface a stderr message to the client. */
export function ensureExecutionStderr(
  stderr: string,
  success: boolean,
  timedOut: boolean
): string {
  if (stderr.trim()) return stderr
  if (timedOut) {
    return "[executor] Wall-clock timeout reached; the container was terminated."
  }
  if (!success) return "Execution failed"
  return stderr
}

export async function runUserCode(input: {
  language: string
  code: string
  stdin: string
}): Promise<ExecutionRunResult> {
  if (!executionConfig.enabled) {
    throw new ExecutionError(
      "Code execution is disabled on this server.",
      503,
      "EXECUTION_DISABLED"
    )
  }

  const canonical = normalizeExecutionLanguage(input.language)
  if (!canonical) {
    throw new ExecutionError(
      "Unsupported language. Use javascript, python, c, cpp, or java.",
      400,
      "UNSUPPORTED_LANGUAGE"
    )
  }

  const def = getLanguageDefinition(canonical)
  if (!def) {
    throw new ExecutionError("Unsupported language.", 400, "UNSUPPORTED_LANGUAGE")
  }

  const workspace = await createExecutionWorkspace()
  try {
    await writeUserSourceFile(workspace, def.filename, input.code)
    const docker = await runDockerIsolated({
      workspaceHostPath: workspace,
      image: def.dockerImage,
      shellCommand: def.shellCommand,
      stdin: input.stdin,
    })
    const exitCode = docker.timedOut
      ? 124
      : docker.exitCode ?? (docker.success ? 0 : 1)
    const success = exitCode === 0 && !docker.timedOut
    const stderr = ensureExecutionStderr(
      docker.stderr,
      success,
      docker.timedOut
    )
    return {
      success,
      stdout: docker.stdout,
      stderr,
      executionTime: docker.executionTime,
      timedOut: docker.timedOut,
      exitCode,
      memory: executionMemoryBudgetBytes(),
    }
  } finally {
    await cleanupExecutionWorkspace(workspace)
  }
}
