import cookieParser from "cookie-parser";
import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";
import { apiRouter } from "./routes/index.js";
const defaultBrowserOrigins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
];
function corsOrigins() {
    const fromEnv = env.CORS_ORIGINS?.split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    if (fromEnv?.length)
        return fromEnv;
    if (env.APP_URL)
        return [env.APP_URL, ...defaultBrowserOrigins];
    return defaultBrowserOrigins;
}
export function createApp() {
    const app = express();
    app.disable("x-powered-by");
    app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
    app.use(cors({
        origin: corsOrigins(),
        credentials: true,
    }));
    app.use(compression());
    app.use(express.json({ limit: "1mb" }));
    app.use(cookieParser());
    app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));
    app.get("/health", (_req, res) => {
        res.status(200).json({ ok: true });
    });
    app.use("/api/v1", apiRouter);
    app.use(errorHandler);
    return app;
}
//# sourceMappingURL=app.js.map