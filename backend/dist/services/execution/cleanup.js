import { removeExecutionWorkspace } from "./workspace-manager.js";
/**
 * Best-effort removal of a host workspace directory after a run (or on failure).
 */
export async function cleanupExecutionWorkspace(workspaceAbsPath) {
    await removeExecutionWorkspace(workspaceAbsPath).catch((err) => {
        console.error("[execution.cleanup]", workspaceAbsPath, err);
    });
}
//# sourceMappingURL=cleanup.js.map