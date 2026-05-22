import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as executionController from "../controllers/execution.controller.js";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth } from "../middleware/require-auth.js";
import { validateBody } from "../middleware/validate.js";
import { executeBodySchema, executionRunBodySchema, sampleTestsBodySchema, } from "../validators/execution.js";
const runLimiter = rateLimit({
    windowMs: 60_000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false,
});
export const executionRouter = Router();
executionRouter.post("/", requireAuth, runLimiter, validateBody(executeBodySchema), asyncHandler(executionController.postExecute));
executionRouter.post("/samples", requireAuth, runLimiter, validateBody(sampleTestsBodySchema), asyncHandler(executionController.postSampleTests));
executionRouter.post("/run", requireAuth, runLimiter, validateBody(executionRunBodySchema), asyncHandler(executionController.postRun));
//# sourceMappingURL=execution.routes.js.map