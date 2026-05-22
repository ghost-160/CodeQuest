import type { Request, Response } from "express";
export type PublicUser = {
    id: string;
    email: string;
    role: string;
    displayName: string | null;
    username?: string;
};
export declare function resolveUserFromRequest(req: Request, res: Response): Promise<PublicUser | null>;
export declare function login(req: Request, res: Response, email: string, password: string): Promise<{
    ok: true;
    user: PublicUser;
} | {
    ok: false;
    status: number;
    code: string;
    message: string;
}>;
export declare function register(req: Request, res: Response, input: {
    email: string;
    password: string;
    displayName: string;
}): Promise<{
    ok: true;
    user: PublicUser;
} | {
    ok: false;
    status: number;
    code: string;
    message: string;
    fields?: Record<string, string[]>;
}>;
export declare function refreshSession(req: Request, res: Response): Promise<{
    ok: true;
    user: Pick<PublicUser, "id" | "email" | "role">;
} | {
    ok: false;
    status: number;
    code: string;
    message: string;
    clearCookies?: boolean;
}>;
export declare function logout(req: Request, res: Response): Promise<void>;
export declare function forgotPassword(email: string, appUrl: string): Promise<void>;
export declare function resetPassword(token: string, password: string): Promise<{
    ok: true;
} | {
    ok: false;
    status: number;
    code: string;
    message: string;
}>;
//# sourceMappingURL=auth.service.d.ts.map