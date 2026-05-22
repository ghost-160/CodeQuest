import { sendValidationError } from "../lib/http.js";
export function validateBody(schema) {
    return (req, res, next) => {
        const parsed = schema.safeParse(req.body);
        if (!parsed.success) {
            const fields = {};
            for (const issue of parsed.error.issues) {
                const path = issue.path.length ? issue.path.join(".") : "_root";
                if (!fields[path])
                    fields[path] = [];
                fields[path].push(issue.message);
            }
            sendValidationError(res, fields);
            return;
        }
        req.body = parsed.data;
        next();
    };
}
//# sourceMappingURL=validate.js.map