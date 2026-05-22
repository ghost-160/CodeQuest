import { Router } from "express";
import { authRouter } from "./auth.routes.js";
import { dashboardRouter } from "./dashboard.routes.js";
import { executionRouter } from "./execution.routes.js";
import { problemRouter } from "./problem.routes.js";
import { submissionRouter } from "./submission.routes.js";
export const apiRouter = Router();
apiRouter.use("/auth", authRouter);
apiRouter.use("/problems", problemRouter);
apiRouter.use("/submissions", submissionRouter);
apiRouter.use("/dashboard", dashboardRouter);
apiRouter.use("/execute", executionRouter);
apiRouter.use("/execution", executionRouter);
//# sourceMappingURL=index.js.map