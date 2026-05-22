import { env } from "../config/env.js";
import { sendError, sendOk } from "../lib/http.js";
import { forgotPassword, login, logout, refreshSession, register, resetPassword, resolveUserFromRequest, } from "../services/auth.service.js";
export async function me(req, res) {
    const user = await resolveUserFromRequest(req, res);
    if (!user) {
        sendError(res, "Not authenticated", 401, { code: "UNAUTHORIZED" });
        return;
    }
    sendOk(res, {
        user: {
            id: user.id,
            email: user.email,
            role: user.role,
            displayName: user.displayName,
        },
    });
}
export async function postLogin(req, res) {
    const result = await login(req, res, req.body.email, req.body.password);
    if (!result.ok) {
        sendError(res, result.message, result.status, { code: result.code });
        return;
    }
    sendOk(res, {
        user: {
            id: result.user.id,
            email: result.user.email,
            role: result.user.role,
            displayName: result.user.displayName,
        },
    });
}
export async function postRegister(req, res) {
    const result = await register(req, res, req.body);
    if (!result.ok) {
        sendError(res, result.message, result.status, {
            code: result.code,
            fields: result.fields,
        });
        return;
    }
    res.status(200).json({
        ok: true,
        message: "Account created successfully",
        data: {
            user: {
                id: result.user.id,
                email: result.user.email,
                role: result.user.role,
                displayName: result.user.displayName,
                username: result.user.username,
            },
        },
    });
}
export async function postRefresh(req, res) {
    const result = await refreshSession(req, res);
    if (!result.ok) {
        sendError(res, result.message, result.status, { code: result.code });
        return;
    }
    sendOk(res, { user: result.user });
}
export async function postLogout(req, res) {
    await logout(req, res);
    sendOk(res, { ok: true });
}
export async function postForgotPassword(req, res) {
    const appUrl = env.APP_URL ?? "http://localhost:3000";
    await forgotPassword(req.body.email, appUrl);
    sendOk(res, {
        sent: true,
        message: "If an account exists for that email, you will receive reset instructions shortly.",
    });
}
export async function postResetPassword(req, res) {
    const result = await resetPassword(req.body.token, req.body.password);
    if (!result.ok) {
        sendError(res, result.message, result.status, { code: result.code });
        return;
    }
    sendOk(res, { reset: true });
}
export function oauthGoogle(_req, res) {
    sendError(res, "Google sign-in is not configured yet. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.", 501, { code: "OAUTH_NOT_CONFIGURED", provider: "google" });
}
export function oauthGithub(_req, res) {
    sendError(res, "GitHub sign-in is not configured yet. Set GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET.", 501, { code: "OAUTH_NOT_CONFIGURED", provider: "github" });
}
//# sourceMappingURL=auth.controller.js.map