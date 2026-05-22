import type { RequestHandler } from "express";
import type { z } from "zod";
export declare function validateBody<T>(schema: z.ZodType<T>): RequestHandler;
//# sourceMappingURL=validate.d.ts.map