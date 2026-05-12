import type { Response } from "express"

export type ApiSuccess<T> = { ok: true; data: T; message?: string }
export type ApiError = {
  ok: false
  error: string
  message: string
  code?: string
  fields?: Record<string, string[]>
  provider?: string
}

export function sendOk<T>(res: Response, data: T, status = 200): void {
  res.status(status).json({ ok: true, data } satisfies ApiSuccess<T>)
}

export function sendOkMessage<T>(
  res: Response,
  data: T,
  message: string,
  status = 200
): void {
  res.status(status).json({ ok: true, data, message } satisfies ApiSuccess<T>)
}

export function sendError(
  res: Response,
  message: string,
  status: number,
  extras?: Partial<Omit<ApiError, "ok" | "message" | "error">>
): void {
  res.status(status).json({
    ok: false,
    error: message,
    message,
    ...extras,
  } satisfies ApiError)
}

export function sendValidationError(
  res: Response,
  fields: Record<string, string[]>
): void {
  res.status(422).json({
    ok: false,
    error: "Validation failed",
    message: "Validation failed",
    code: "VALIDATION_ERROR",
    fields,
  } satisfies ApiError)
}
