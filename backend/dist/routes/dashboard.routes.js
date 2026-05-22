import { Router } from "express";
import * as dashboardController from "../controllers/dashboard.controller.js";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth } from "../middleware/require-auth.js";
export const dashboardRouter = Router();
dashboardRouter.get("/summary", requireAuth, asyncHandler(dashboardController.getDashboard));
//# sourceMappingURL=dashboard.routes.js.map