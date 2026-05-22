export type DockerExecutionResult = {
    success: boolean;
    stdout: string;
    stderr: string;
    executionTime: number;
    timedOut: boolean;
    exitCode: number | null;
};
/**
 * Runs a single command inside an ephemeral Docker container with hardened defaults.
 * The caller must mount only the intended workspace and keep user code off the host elsewhere.
 */
export declare function runDockerIsolated(params: {
    workspaceHostPath: string;
    image: string;
    shellCommand: string;
    stdin: string;
}): Promise<DockerExecutionResult>;
//# sourceMappingURL=docker-runner.d.ts.map