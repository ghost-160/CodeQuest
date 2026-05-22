import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { tmpdir } from "node:os"

const PREFIX = join(tmpdir(), "cq-exec-")

export async function createExecutionWorkspace(): Promise<string> {
  return mkdtemp(PREFIX)
}

export async function writeUserSourceFile(
  workspaceAbsPath: string,
  filename: string,
  code: string
): Promise<void> {
  const target = join(workspaceAbsPath, filename)
  await writeFile(target, code, { encoding: "utf8", mode: 0o600 })
}

export async function removeExecutionWorkspace(
  workspaceAbsPath: string
): Promise<void> {
  await rm(workspaceAbsPath, { recursive: true, force: true })
}
