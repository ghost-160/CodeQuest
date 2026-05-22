import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
const PREFIX = join(tmpdir(), "cq-exec-");
export async function createExecutionWorkspace() {
    return mkdtemp(PREFIX);
}
export async function writeUserSourceFile(workspaceAbsPath, filename, code) {
    const target = join(workspaceAbsPath, filename);
    await writeFile(target, code, { encoding: "utf8", mode: 0o600 });
}
export async function removeExecutionWorkspace(workspaceAbsPath) {
    await rm(workspaceAbsPath, { recursive: true, force: true });
}
//# sourceMappingURL=workspace-manager.js.map