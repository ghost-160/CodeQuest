import { Router } from "express"

import * as problemController from "../controllers/problem.controller.js"
import { asyncHandler } from "../middleware/async-handler.js"
import { optionalAuth } from "../middleware/optional-auth.js"

export const problemRouter = Router()

problemRouter.get("/", optionalAuth, asyncHandler(problemController.listProblems))
problemRouter.get("/:slug", asyncHandler(problemController.getProblem))
