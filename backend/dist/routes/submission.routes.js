import { Router } from "express";
import * as submissionController from "../controllers/submission.controller.js";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth } from "../middleware/require-auth.js";
import { validateBody } from "../middleware/validate.js";
import { createSubmissionSchema } from "../validators/problem.js";
export const submissionRouter = Router();
submissionRouter.get("/", requireAuth, asyncHandler(submissionController.listSubmissions));
submissionRouter.post("/", requireAuth, validateBody(createSubmissionSchema), asyncHandler(submissionController.postSubmission));
//# sourceMappingURL=submission.routes.js.map