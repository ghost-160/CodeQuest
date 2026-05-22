import { z } from "zod";
export declare const createSubmissionSchema: z.ZodObject<{
    problemId: z.ZodString;
    language: z.ZodString;
    code: z.ZodOptional<z.ZodString>;
    sourceCode: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
//# sourceMappingURL=problem.d.ts.map