import { env } from "../config/env.js";
import { ACCESS_COOKIE, ACCESS_TOKEN_TTL_SEC, REFRESH_COOKIE, REFRESH_TOKEN_TTL_MS, } from "./constants.js";
const secure = env.NODE_ENV === "production";
export function setAuthCookies(res, accessToken, refreshToken) {
    res.cookie(ACCESS_COOKIE, accessToken, {
        httpOnly: true,
        secure,
        sameSite: "lax",
        path: "/",
        maxAge: ACCESS_TOKEN_TTL_SEC * 1000,
    });
    res.cookie(REFRESH_COOKIE, refreshToken, {
        httpOnly: true,
        secure,
        sameSite: "lax",
        path: "/",
        maxAge: REFRESH_TOKEN_TTL_MS,
    });
}
export function clearAuthCookies(res) {
    res.clearCookie(ACCESS_COOKIE, {
        httpOnly: true,
        secure,
        sameSite: "lax",
        path: "/",
    });
    res.clearCookie(REFRESH_COOKIE, {
        httpOnly: true,
        secure,
        sameSite: "lax",
        path: "/",
    });
}
//# sourceMappingURL=cookies.js.map