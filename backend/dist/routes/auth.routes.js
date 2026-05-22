import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as authController from "../controllers/auth.controller.js";
import { asyncHandler } from "../middleware/async-handler.js";
import { validateBody } from "../middleware/validate.js";
import { forgotPasswordSchema, loginSchema, registerSchema, resetPasswordSchema, } from "../validators/auth.js";
const authLimiter = rateLimit({
    windowMs: 60_000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false,
});
const strictAuthLimiter = rateLimit({
    windowMs: 60_000,
    limit: 15,
    standardHeaders: true,
    legacyHeaders: false,
});
export const authRouter = Router();
authRouter.get("/me", asyncHandler(authController.me));
authRouter.post("/login", strictAuthLimiter, validateBody(loginSchema), asyncHandler(authController.postLogin));
authRouter.post("/register", strictAuthLimiter, validateBody(registerSchema), asyncHandler(authController.postRegister));
authRouter.post("/refresh", authLimiter, asyncHandler(authController.postRefresh));
authRouter.post("/logout", authLimiter, asyncHandler(authController.postLogout));
authRouter.post("/forgot-password", strictAuthLimiter, validateBody(forgotPasswordSchema), asyncHandler(authController.postForgotPassword));
authRouter.post("/reset-password", strictAuthLimiter, validateBody(resetPasswordSchema), asyncHandler(authController.postResetPassword));
authRouter.get("/oauth/google", authController.oauthGoogle);
authRouter.get("/oauth/github", authController.oauthGithub);
//# sourceMappingURL=auth.routes.js.map