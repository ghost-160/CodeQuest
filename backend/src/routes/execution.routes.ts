import { Router } from "express"

import { postRun } from "../controllers/execution.controller.js"
import { requireAuth } from "../middleware/require-auth.js"

export const executionRouter = Router()

executionRouter.post("/run", requireAuth, postRun)
