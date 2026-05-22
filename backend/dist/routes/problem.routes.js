import { Router } from "express";
import { getProblemBySlug, getProblems, } from "../controllers/problem.controller.js";
import { optionalAuth } from "../middleware/optional-auth.js";
export const problemRouter = Router();
problemRouter.get("/", optionalAuth, getProblems);
problemRouter.get("/:slug", optionalAuth, getProblemBySlug);
//# sourceMappingURL=problem.routes.js.map