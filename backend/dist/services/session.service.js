import { prisma } from "../lib/prisma.js";
import { REFRESH_TOKEN_TTL_MS } from "../lib/constants.js";
import { hashOpaqueToken } from "../lib/token-hash.js";
export async function createUserSession(params) {
    const refreshHash = hashOpaqueToken(params.refreshToken);
    const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);
    return prisma.session.create({
        data: {
            userId: params.userId,
            refreshHash,
            userAgent: params.userAgent ?? undefined,
            ipAddress: params.ipAddress ?? undefined,
            expiresAt,
        },
    });
}
export async function findSessionByRefreshToken(refreshToken) {
    const refreshHash = hashOpaqueToken(refreshToken);
    const session = await prisma.session.findFirst({
        where: {
            refreshHash,
            expiresAt: { gt: new Date() },
        },
        include: { user: true },
    });
    return session;
}
export async function rotateSessionRefresh(sessionId, newRefreshToken) {
    const refreshHash = hashOpaqueToken(newRefreshToken);
    const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);
    return prisma.session.update({
        where: { id: sessionId },
        data: {
            refreshHash,
            expiresAt,
            updatedAt: new Date(),
        },
    });
}
export async function deleteSessionByRefreshToken(refreshToken) {
    const refreshHash = hashOpaqueToken(refreshToken);
    await prisma.session.deleteMany({ where: { refreshHash } });
}
//# sourceMappingURL=session.service.js.map