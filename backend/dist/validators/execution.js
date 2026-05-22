import { z } from "zod";
export const executeBodySchema = z.object({
    language: z.string().min(1).max(64),
    sourceCode: z.string().min(1).max(512_000),
    stdin: z.string().max(128_000).optional().default(""),
});
/** Legacy /execution/run body */
export const executionRunBodySchema = z.object({
    language: z.string().min(1).max(64),
    code: z.string().min(1).max(512_000),
    stdin: z.string().max(128_000).optional().default(""),
});
export const sampleTestsBodySchema = z.object({
    language: z.string().min(1).max(64),
    sourceCode: z.string().min(1).max(512_000),
    problemId: z.string().min(1),
});
//# sourceMappingURL=execution.js.map