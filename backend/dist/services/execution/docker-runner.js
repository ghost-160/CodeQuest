import { spawn } from "node:child_process";
import { executionConfig } from "../../config/execution.js";
const MAX_CAPTURE_BYTES = 512 * 1024;
function appendCapped(acc, chunk) {
    if (acc.value.length >= MAX_CAPTURE_BYTES)
        return;
    const text = chunk.toString("utf8");
    const room = MAX_CAPTURE_BYTES - acc.value.length;
    acc.value += text.slice(0, room);
}
/**
 * Runs a single command inside an ephemeral Docker container with hardened defaults.
 * The caller must mount only the intended workspace and keep user code off the host elsewhere.
 */
export function runDockerIsolated(params) {
    const { workspaceHostPath, image, shellCommand, stdin } = params;
    const docker = executionConfig.dockerBinary;
    const timeoutMs = executionConfig.timeoutMs;
    const args = [
        "run",
        "-i",
        "--rm",
        "--network",
        "none",
        "--memory",
        executionConfig.memoryLimit,
        "--cpus",
        String(executionConfig.cpus),
        "--pids-limit",
        String(executionConfig.pidsLimit),
        "--security-opt",
        "no-new-privileges",
        "--cap-drop",
        "ALL",
        "--read-only",
        "--tmpfs",
        `/tmp:rw,noexec,nosuid,size=${executionConfig.tmpfsSize}`,
        "-v",
        `${workspaceHostPath}:/workspace:rw`,
        "-w",
        "/workspace",
        image,
        "sh",
        "-c",
        shellCommand,
    ];
    return new Promise((resolve) => {
        const started = Date.now();
        let timedOut = false;
        const stdout = { value: "" };
        const stderr = { value: "" };
        const child = spawn(docker, args, {
            env: process.env,
            stdio: ["pipe", "pipe", "pipe"],
            windowsHide: true,
        });
        const timer = setTimeout(() => {
            timedOut = true;
            try {
                child.kill("SIGKILL");
            }
            catch {
                /* ignore */
            }
        }, timeoutMs);
        child.stdout?.on("data", (c) => appendCapped(stdout, c));
        child.stderr?.on("data", (c) => appendCapped(stderr, c));
        child.on("error", (err) => {
            clearTimeout(timer);
            resolve({
                success: false,
                stdout: stdout.value,
                stderr: stderr.value +
                    `\n[executor] Failed to start Docker: ${err instanceof Error ? err.message : String(err)}`,
                executionTime: Date.now() - started,
                timedOut: false,
                exitCode: null,
            });
        });
        try {
            if (stdin.length > 0) {
                child.stdin?.write(stdin, "utf8");
            }
            child.stdin?.end();
        }
        catch {
            try {
                child.stdin?.end();
            }
            catch {
                /* ignore */
            }
        }
        child.on("close", (code) => {
            clearTimeout(timer);
            const executionTime = Date.now() - started;
            const exitCode = typeof code === "number" ? code : null;
            const success = exitCode === 0 && !timedOut;
            let errText = stderr.value;
            if (timedOut) {
                errText +=
                    (errText ? "\n" : "") +
                        "[executor] Wall-clock timeout reached; the container was terminated.";
            }
            else if (!success && !errText.trim()) {
                errText = "Execution failed";
            }
            resolve({
                success,
                stdout: stdout.value,
                stderr: errText,
                executionTime,
                timedOut,
                exitCode,
            });
        });
    });
}
//# sourceMappingURL=docker-runner.js.map