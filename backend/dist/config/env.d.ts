import "dotenv/config";
import { z } from "zod";
declare const schema: z.ZodObject<{
    NODE_ENV: z.ZodDefault<z.ZodEnum<{
        development: "development";
        production: "production";
        test: "test";
    }>>;
    PORT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    DATABASE_URL: z.ZodString;
    JWT_SECRET: z.ZodString;
    APP_URL: z.ZodOptional<z.ZodString>;
    CORS_ORIGINS: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type Env = z.infer<typeof schema>;
export declare const env: Env;
export {};
//# sourceMappingURL=env.d.ts.map