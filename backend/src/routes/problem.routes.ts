import { Router } from "express"

import * as problemController from "../controllers/problem.controller.js"
import { asyncHandler } from "../middleware/async-handler.js"

export const problemRouter = Router()

problemRouter.get("/", asyncHandler(problemController.listProblems))
problemRouter.get("/:slug", asyncHandler(problemController.getProblem))
