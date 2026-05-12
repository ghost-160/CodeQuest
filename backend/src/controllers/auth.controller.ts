import type { Request, Response } from "express"

import { env } from "../config/env.js"
import { sendError, sendOk } from "../lib/http.js"
import {
  forgotPassword,
  login,
  logout,
  refreshSession,
  register,
  resetPassword,
  resolveUserFromRequest,
} from "../services/auth.service.js"

export async function me(req: Request, res: Response): Promise<void> {
  const user = await resolveUserFromRequest(req, res)
  if (!user) {
    sendError(res, "Not authenticated", 401, { code: "UNAUTHORIZED" })
    return
  }
  sendOk(res, {
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      displayName: user.displayName,
    },
  })
}

export async function postLogin(req: Request, res: Response): Promise<void> {
  const result = await login(req, res, req.body.email, req.body.password)
  if (!result.ok) {
    sendError(res, result.message, result.status, { code: result.code })
    return
  }
  sendOk(res, {
    user: {
      id: result.user.id,
      email: result.user.email,
      role: result.user.role,
      displayName: result.user.displayName,
    },
  })
}

export async function postRegister(req: Request, res: Response): Promise<void> {
  const result = await register(req, res, req.body)
  if (!result.ok) {
    sendError(res, result.message, result.status, {
      code: result.code,
      fields: result.fields,
    })
    return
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
  })
}

export async function postRefresh(req: Request, res: Response): Promise<void> {
  const result = await refreshSession(req, res)
  if (!result.ok) {
    sendError(res, result.message, result.status, { code: result.code })
    return
  }
  sendOk(res, { user: result.user })
}

export async function postLogout(req: Request, res: Response): Promise<void> {
  await logout(req, res)
  sendOk(res, { ok: true as const })
}

export async function postForgotPassword(
  req: Request,
  res: Response
): Promise<void> {
  const appUrl = env.APP_URL ?? "http://localhost:3000"
  await forgotPassword(req.body.email, appUrl)
  sendOk(res, {
    sent: true as const,
    message:
      "If an account exists for that email, you will receive reset instructions shortly.",
  })
}

export async function postResetPassword(
  req: Request,
  res: Response
): Promise<void> {
  const result = await resetPassword(req.body.token, req.body.password)
  if (!result.ok) {
    sendError(res, result.message, result.status, { code: result.code })
    return
  }
  sendOk(res, { reset: true as const })
}

export function oauthGoogle(_req: Request, res: Response): void {
  sendError(
    res,
    "Google sign-in is not configured yet. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.",
    501,
    { code: "OAUTH_NOT_CONFIGURED", provider: "google" }
  )
}

export function oauthGithub(_req: Request, res: Response): void {
  sendError(
    res,
    "GitHub sign-in is not configured yet. Set GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET.",
    501,
    { code: "OAUTH_NOT_CONFIGURED", provider: "github" }
  )
}
