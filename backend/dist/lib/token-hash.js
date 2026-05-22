import { createHash, randomBytes } from "crypto";
export function generateRefreshToken() {
    return randomBytes(48).toString("hex");
}
export function hashOpaqueToken(token) {
    return createHash("sha256").update(token, "utf8").digest("hex");
}
//# sourceMappingURL=token-hash.js.map