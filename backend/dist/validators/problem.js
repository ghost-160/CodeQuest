import { z } from "zod";
export const createSubmissionSchema = z
    .object({
    problemId: z.string().min(1, "problemId is required"),
    language: z.string().min(1, "language is required").max(64),
    code: z.string().max(512_000).optional(),
    sourceCode: z.string().max(512_000).optional(),
})
    .refine((b) => (b.code?.length ?? 0) > 0 || (b.sourceCode?.length ?? 0) > 0, {
    message: "code or sourceCode is required",
});
//# sourceMappingURL=problem.js.map