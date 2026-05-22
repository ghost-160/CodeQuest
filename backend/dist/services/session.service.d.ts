import type { Session, User } from "@prisma/client";
export type SessionWithUser = Session & {
    user: User;
};
export declare function createUserSession(params: {
    userId: string;
    refreshToken: string;
    userAgent?: string | null;
    ipAddress?: string | null;
}): Promise<Session>;
export declare function findSessionByRefreshToken(refreshToken: string): Promise<SessionWithUser | null>;
export declare function rotateSessionRefresh(sessionId: string, newRefreshToken: string): Promise<Session>;
export declare function deleteSessionByRefreshToken(refreshToken: string): Promise<void>;
//# sourceMappingURL=session.service.d.ts.map