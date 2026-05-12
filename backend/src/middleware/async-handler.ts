import type { RequestHandler } from "express"

export function asyncHandler(
  fn: (...args: Parameters<RequestHandler>) => Promise<void>
): RequestHandler {
  return (req, res, next) => {
    void fn(req, res, next).catch(next)
  }
}
