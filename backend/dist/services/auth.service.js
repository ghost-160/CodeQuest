import { randomBytes } from "crypto";
import { Prisma, UserRole } from "@prisma/client";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "../lib/constants.js";
import { clearAuthCookies, setAuthCookies } from "../lib/cookies.js";
import { signAccessToken, verifyAccessToken } from "../lib/jwt.js";
import { prisma } from "../lib/prisma.js";
import { hashPassword, verifyPassword } from "../lib/password.js";
import { getRequestMeta } from "../lib/request-meta.js";
import { generateRefreshToken, hashOpaqueToken } from "../lib/token-hash.js";
import { createUserSession, deleteSessionByRefreshToken, findSessionByRefreshToken, rotateSessionRefresh, } from "./session.service.js";
function usernameBaseFromDisplayName(displayName) {
    const slug = displayName
        .trim()
        .toLowerCase()
        .normalize("NFKD")
        .replace(/\p{M}/gu, "")
        .replace(/\s+/g, "_")
        .replace(/[^a-z0-9_]/g, "")
        .slice(0, 30);
    if (slug.length >= 2)
        return slug;
    return `user_${randomBytes(4).toString("hex")}`;
}
async function allocateUniqueUsername(base) {
    for (let n = 0; n < 50; n += 1) {
        const suffix = n === 0 ? "" : `_${n}`;
        const trimmedBase = base.slice(0, Math.max(1, 30 - suffix.length));
        const candidate = `${trimmedBase}${suffix}`;
        const clash = await prisma.user.findUnique({
            where: { username: candidate },
        });
        if (!clash)
            return candidate;
    }
    const fallback = `user_${randomBytes(6).toString("hex")}`;
    const clash = await prisma.user.findUnique({
        where: { username: fallback },
    });
    if (!clash)
        return fallback;
    return `user_${randomBytes(8).toString("hex")}`;
}
export async function resolveUserFromRequest(req, res) {
    const access = req.cookies[ACCESS_COOKIE];
    let claims = await verifyAccessToken(access);
    if (!claims) {
        const refresh = req.cookies[REFRESH_COOKIE];
        if (!refresh)
            return null;
        const session = await findSessionByRefreshToken(refresh);
        if (!session) {
            clearAuthCookies(res);
            return null;
        }
        const newRefresh = generateRefreshToken();
        await rotateSessionRefresh(session.id, newRefresh);
        const newAccess = await signAccessToken({
            userId: session.user.id,
            email: session.user.email,
            role: session.user.role,
            sessionId: session.id,
        });
        if (!newAccess)
            return null;
        setAuthCookies(res, newAccess, newRefresh);
        claims = await verifyAccessToken(newAccess);
        if (!claims)
            return null;
    }
    const user = await prisma.user.findUnique({
        where: { id: claims.sub },
        include: { profile: true },
    });
    if (!user)
        return null;
    return {
        id: user.id,
        email: user.email,
        role: user.role,
        displayName: user.profile?.displayName ?? null,
        username: user.username,
    };
}
export async function login(req, res, email, password) {
    const user = await prisma.user.findUnique({
        where: { email },
        include: { profile: true },
    });
    if (!user?.passwordHash) {
        return {
            ok: false,
            status: 401,
            code: "INVALID_CREDENTIALS",
            message: "Invalid email or password",
        };
    }
    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
        return {
            ok: false,
            status: 401,
            code: "INVALID_CREDENTIALS",
            message: "Invalid email or password",
        };
    }
    const refreshToken = generateRefreshToken();
    const { userAgent, ipAddress } = getRequestMeta(req);
    const session = await createUserSession({
        userId: user.id,
        refreshToken,
        userAgent,
        ipAddress,
    });
    const accessToken = await signAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role,
        sessionId: session.id,
    });
    if (!accessToken) {
        await prisma.session.delete({
            where: { id: session.id },
        }).catch(() => { });
        return {
            ok: false,
            status: 500,
            code: "JWT_SECRET",
            message: "Server misconfiguration: JWT_SECRET",
        };
    }
    setAuthCookies(res, accessToken, refreshToken);
    return {
        ok: true,
        user: {
            id: user.id,
            email: user.email,
            role: user.role,
            displayName: user.profile?.displayName ?? null,
            username: user.username,
        },
    };
}
export async function register(req, res, input) {
    try {
        const existingEmail = await prisma.user.findUnique({
            where: { email: input.email },
        });
        if (existingEmail) {
            return {
                ok: false,
                status: 409,
                code: "EMAIL_TAKEN",
                message: "An account with this email already exists",
                fields: {
                    email: ["An account with this email already exists"],
                },
            };
        }
        const usernameBase = usernameBaseFromDisplayName(input.displayName);
        const username = await allocateUniqueUsername(usernameBase);
        const passwordHash = await hashPassword(input.password);
        const { userAgent, ipAddress } = getRequestMeta(req);
        const user = await prisma.user.create({
            data: {
                email: input.email,
                username,
                passwordHash,
                role: UserRole.USER,
                profile: {
                    create: {
                        displayName: input.displayName,
                    },
                },
                userStats: {
                    create: {},
                },
            },
            include: {
                profile: true,
            },
        });
        const refreshToken = generateRefreshToken();
        const session = await createUserSession({
            userId: user.id,
            refreshToken,
            userAgent,
            ipAddress,
        });
        const accessToken = await signAccessToken({
            userId: user.id,
            email: user.email,
            role: user.role,
            sessionId: session.id,
        });
        if (!accessToken) {
            await prisma.session.delete({
                where: { id: session.id },
            }).catch(() => { });
            return {
                ok: false,
                status: 500,
                code: "JWT_SECRET",
                message: "Server misconfiguration: JWT_SECRET",
            };
        }
        setAuthCookies(res, accessToken, refreshToken);
        return {
            ok: true,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                displayName: user.profile?.displayName ?? null,
                username: user.username,
            },
        };
    }
    catch (err) {
        console.error("[auth.register]", err);
        if (err instanceof Prisma.PrismaClientKnownRequestError) {
            if (err.code === "P2002") {
                return {
                    ok: false,
                    status: 409,
                    code: "UNIQUE_VIOLATION",
                    message: "Email or username already exists",
                };
            }
        }
        return {
            ok: false,
            status: 500,
            code: "INTERNAL",
            message: "Something went wrong",
        };
    }
}
export async function refreshSession(req, res) {
    const refresh = req.cookies[REFRESH_COOKIE];
    if (!refresh) {
        return {
            ok: false,
            status: 401,
            code: "NO_REFRESH",
            message: "No refresh session",
        };
    }
    const session = await findSessionByRefreshToken(refresh);
    if (!session) {
        clearAuthCookies(res);
        return {
            ok: false,
            status: 401,
            code: "INVALID_REFRESH",
            message: "Invalid or expired session",
            clearCookies: true,
        };
    }
    const newRefresh = generateRefreshToken();
    await rotateSessionRefresh(session.id, newRefresh);
    const accessToken = await signAccessToken({
        userId: session.user.id,
        email: session.user.email,
        role: session.user.role,
        sessionId: session.id,
    });
    if (!accessToken) {
        return {
            ok: false,
            status: 500,
            code: "JWT_SECRET",
            message: "Server misconfiguration: JWT_SECRET",
        };
    }
    setAuthCookies(res, accessToken, newRefresh);
    return {
        ok: true,
        user: {
            id: session.user.id,
            email: session.user.email,
            role: session.user.role,
        },
    };
}
export async function logout(req, res) {
    const refresh = req.cookies[REFRESH_COOKIE];
    if (refresh) {
        await deleteSessionByRefreshToken(refresh);
    }
    clearAuthCookies(res);
}
const RESET_TTL_MS = 1000 * 60 * 60;
export async function forgotPassword(email, appUrl) {
    const user = await prisma.user.findUnique({
        where: { email },
        select: {
            id: true,
            email: true,
            passwordHash: true,
        },
    });
    if (!user?.passwordHash)
        return;
    await prisma.verificationToken.deleteMany({
        where: {
            identifier: user.email,
            type: "PASSWORD_RESET",
        },
    });
    const rawToken = randomBytes(32).toString("hex");
    const tokenHash = hashOpaqueToken(rawToken);
    await prisma.verificationToken.create({
        data: {
            identifier: user.email,
            token: tokenHash,
            type: "PASSWORD_RESET",
            expiresAt: new Date(Date.now() + RESET_TTL_MS),
        },
    });
    const base = appUrl.replace(/\/$/, "");
    const link = `${base}/reset-password?token=${rawToken}`;
    if (process.env.NODE_ENV === "development") {
        console.info(`[CodeQuest auth] Password reset link for ${email}: ${link}`);
    }
}
export async function resetPassword(token, password) {
    const tokenHash = hashOpaqueToken(token);
    const record = await prisma.verificationToken.findFirst({
        where: {
            token: tokenHash,
            type: "PASSWORD_RESET",
            expiresAt: {
                gt: new Date(),
            },
        },
    });
    if (!record) {
        return {
            ok: false,
            status: 400,
            code: "INVALID_TOKEN",
            message: "Invalid or expired reset link",
        };
    }
    const user = await prisma.user.findUnique({
        where: {
            email: record.identifier,
        },
    });
    if (!user) {
        await prisma.verificationToken.delete({
            where: {
                id: record.id,
            },
        });
        return {
            ok: false,
            status: 400,
            code: "INVALID_TOKEN",
            message: "Invalid or expired reset link",
        };
    }
    const passwordHash = await hashPassword(password);
    await prisma.$transaction([
        prisma.user.update({
            where: {
                id: user.id,
            },
            data: {
                passwordHash,
            },
        }),
        prisma.verificationToken.delete({
            where: {
                id: record.id,
            },
        }),
        prisma.session.deleteMany({
            where: {
                userId: user.id,
            },
        }),
    ]);
    return {
        ok: true,
    };
}
//# sourceMappingURL=auth.service.js.map