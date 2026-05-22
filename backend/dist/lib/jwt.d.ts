export type AccessTokenClaims = {
    sub: string;
    email: string;
    role: string;
    sid: string;
};
export declare function signAccessToken(claims: {
    userId: string;
    email: string;
    role: string;
    sessionId: string;
}): Promise<string | null>;
export declare function verifyAccessToken(token: string | undefined): Promise<AccessTokenClaims | null>;
//# sourceMappingURL=jwt.d.ts.map