import { executionConfig } from "../../config/execution.js";
function gccImage() {
    return executionConfig.imageCpp;
}
export const LANGUAGE_DEFINITIONS = [
    {
        id: "javascript",
        filename: "main.js",
        dockerImage: executionConfig.imageJavascript,
        shellCommand: "set -eu; node main.js",
    },
    {
        id: "python",
        filename: "main.py",
        dockerImage: executionConfig.imagePython,
        shellCommand: "set -eu; python3 -u main.py",
    },
    {
        id: "c",
        filename: "main.c",
        dockerImage: gccImage(),
        shellCommand: "set -eu; gcc -O2 -std=c17 -o main main.c && ./main",
    },
    {
        id: "cpp",
        filename: "main.cpp",
        dockerImage: gccImage(),
        shellCommand: "set -eu; g++ -O2 -std=c++17 -o main main.cpp && ./main",
    },
    {
        id: "java",
        filename: "Main.java",
        dockerImage: executionConfig.imageJava,
        shellCommand: "set -eu; javac Main.java && java Main",
    },
];
const byId = new Map(LANGUAGE_DEFINITIONS.map((d) => [d.id, d]));
/** Map editor / API aliases to canonical execution language ids. */
export function normalizeExecutionLanguage(raw) {
    const s = raw.trim().toLowerCase();
    const map = {
        javascript: "javascript",
        js: "javascript",
        node: "javascript",
        typescript: "javascript",
        ts: "javascript",
        python: "python",
        py: "python",
        c: "c",
        cpp: "cpp",
        "c++": "cpp",
        cxx: "cpp",
        java: "java",
    };
    return map[s] ?? null;
}
export function getLanguageDefinition(id) {
    return byId.get(id);
}
//# sourceMappingURL=language-config.js.map