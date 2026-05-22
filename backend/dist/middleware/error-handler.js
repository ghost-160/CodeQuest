import { sendError } from "../lib/http.js";
export const errorHandler = (err, _req, res, _next) => {
    console.error("[api]", err);
    sendError(res, "Something went wrong", 500, { code: "INTERNAL" });
};
//# sourceMappingURL=error-handler.js.map