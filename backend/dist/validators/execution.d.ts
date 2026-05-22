import { z } from "zod";
export declare const executeBodySchema: z.ZodObject<{
    language: z.ZodString;
    sourceCode: z.ZodString;
    stdin: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
export type ExecuteBody = z.infer<typeof executeBodySchema>;
/** Legacy /execution/run body */
export declare const executionRunBodySchema: z.ZodObject<{
    language: z.ZodString;
    code: z.ZodString;
    stdin: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
export type ExecutionRunBody = z.infer<typeof executionRunBodySchema>;
export declare const sampleTestsBodySchema: z.ZodObject<{
    language: z.ZodString;
    sourceCode: z.ZodString;
    problemId: z.ZodString;
}, z.core.$strip>;
export type SampleTestsBody = z.infer<typeof sampleTestsBodySchema>;
//# sourceMappingURL=execution.d.ts.map