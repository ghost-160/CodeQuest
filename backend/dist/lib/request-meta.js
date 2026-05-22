export function getRequestMeta(req) {
    const userAgent = req.get("user-agent") ?? undefined;
    const forwarded = req.get("x-forwarded-for");
    const ipAddress = forwarded?.split(",")[0]?.trim() || req.get("x-real-ip") || undefined;
    return { userAgent, ipAddress };
}
//# sourceMappingURL=request-meta.js.map