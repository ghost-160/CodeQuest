/**
 * Docker execution limits (read from environment; safe defaults for local dev).
 * Does not use the main `env` zod schema so missing vars never block API boot.
 */
function num(v: string | undefined, fallback: number): number {
  const n = v ? Number(v) : NaN
  return Number.isFinite(n) && n > 0 ? n : fallback
}

function str(v: string | undefined, fallback: string): string {
  return v && v.trim() ? v.trim() : fallback
}

export const executionConfig = {
  /** When false, POST /execution/run returns 503 without invoking Docker. */
  get enabled(): boolean {
    return process.env.EXECUTION_ENABLED !== "false"
  },

  get dockerBinary(): string {
    return str(process.env.DOCKER_PATH, "docker")
  },

  /** Wall-clock cap for the docker CLI process (ms). */
  get timeoutMs(): number {
    return Math.min(120_000, Math.max(1_000, num(process.env.EXECUTION_TIMEOUT_MS, 5_000)))
  },

  get memoryLimit(): string {
    return str(process.env.EXECUTION_MEMORY, "128m")
  },

  get cpus(): number {
    return Math.min(4, Math.max(0.125, num(process.env.EXECUTION_CPUS, 0.5)))
  },

  get pidsLimit(): number {
    return Math.min(512, Math.max(16, num(process.env.EXECUTION_PIDS_LIMIT, 64)))
  },

  get tmpfsSize(): string {
    return str(process.env.EXECUTION_TMPFS_SIZE, "64m")
  },

  get imageJavascript(): string {
    return str(process.env.EXEC_IMAGE_JAVASCRIPT, "node:20-alpine")
  },

  get imagePython(): string {
    return str(process.env.EXEC_IMAGE_PYTHON, "python:3.11-alpine")
  },

  get imageCpp(): string {
    return str(process.env.EXEC_IMAGE_GCC, "gcc:14-bookworm")
  },

  get imageJava(): string {
    return str(process.env.EXEC_IMAGE_JAVA, "eclipse-temurin:21-jdk-alpine")
  },
} as const

/** Approximate memory budget in bytes (from EXECUTION_MEMORY, e.g. 128m). */
export function executionMemoryBudgetBytes(): number {
  const raw = executionConfig.memoryLimit.trim().toLowerCase()
  const m = raw.match(/^(\d+(?:\.\d+)?)([kmg])?$/i)
  if (!m) return 128 * 1024 * 1024
  const n = Number(m[1])
  const unit = (m[2] ?? "m").toLowerCase()
  const mult =
    unit === "g" ? 1024 ** 3 : unit === "m" ? 1024 ** 2 : unit === "k" ? 1024 : 1
  return Math.round(n * mult)
}
