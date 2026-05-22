export type ExecutionLanguageId = "javascript" | "python" | "c" | "cpp" | "java";
export type LanguageDefinition = {
    id: ExecutionLanguageId;
    /** Source file path inside /workspace */
    filename: string;
    dockerImage: string;
    /** POSIX sh command executed in /workspace (set -eu; ...) */
    shellCommand: string;
};
export declare const LANGUAGE_DEFINITIONS: readonly LanguageDefinition[];
/** Map editor / API aliases to canonical execution language ids. */
export declare function normalizeExecutionLanguage(raw: string): ExecutionLanguageId | null;
export declare function getLanguageDefinition(id: ExecutionLanguageId): LanguageDefinition | undefined;
//# sourceMappingURL=language-config.d.ts.map