import type { Response } from "express";
export type ApiSuccess<T> = {
    ok: true;
    data: T;
    message?: string;
};
export type ApiError = {
    ok: false;
    error: string;
    message: string;
    code?: string;
    fields?: Record<string, string[]>;
    provider?: string;
};
export declare function sendOk<T>(res: Response, data: T, status?: number): void;
export declare function sendOkMessage<T>(res: Response, data: T, message: string, status?: number): void;
export declare function sendError(res: Response, message: string, status: number, extras?: Partial<Omit<ApiError, "ok" | "message" | "error">>): void;
export declare function sendValidationError(res: Response, fields: Record<string, string[]>): void;
//# sourceMappingURL=http.d.ts.map