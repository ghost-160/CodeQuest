export function sendOk(res, data, status = 200) {
    res.status(status).json({ ok: true, data });
}
export function sendOkMessage(res, data, message, status = 200) {
    res.status(status).json({ ok: true, data, message });
}
export function sendError(res, message, status, extras) {
    res.status(status).json({
        ok: false,
        error: message,
        message,
        ...extras,
    });
}
export function sendValidationError(res, fields) {
    res.status(422).json({
        ok: false,
        error: "Validation failed",
        message: "Validation failed",
        code: "VALIDATION_ERROR",
        fields,
    });
}
//# sourceMappingURL=http.js.map