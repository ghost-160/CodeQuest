import "dotenv/config";
import { z } from "zod";
const schema = z.object({
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),
    PORT: z.coerce.number().default(4000),
    DATABASE_URL: z.string().min(1),
    JWT_SECRET: z.string().min(32),
    APP_URL: z.string().url().optional(),
    /** Comma-separated browser origins allowed to call the API with credentials (dev defaults apply). */
    CORS_ORIGINS: z.string().optional(),
});
export const env = schema.parse({
    NODE_ENV: process.env.NODE_ENV,
    PORT: process.env.PORT,
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    APP_URL: process.env.APP_URL,
    CORS_ORIGINS: process.env.CORS_ORIGINS,
});
//# sourceMappingURL=env.js.map