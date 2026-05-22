import { sendError, sendOk } from "../lib/http.js";
import { createSubmission, listSubmissionsForUser, verdictToApiStatus, } from "../services/submission.service.js";
export async function listSubmissions(req, res) {
    const user = res.locals.authUser;
    if (!user) {
        sendError(res, "Not authenticated", 401, { code: "UNAUTHORIZED" });
        return;
    }
    const raw = req.query["limit"];
    const limit = typeof raw === "string" ? Math.min(100, Math.max(1, Number(raw) || 50)) : 50;
    const rows = await listSubmissionsForUser(user.id, limit);
    const submissions = rows.map((s) => ({
        id: s.id,
        status: verdictToApiStatus(s.verdict),
        language: s.language,
        runtime: s.runtime,
        memory: s.memory,
        createdAt: s.createdAt,
        passedTests: null,
        totalTests: null,
        problem: s.problem,
    }));
    sendOk(res, { submissions });
}
export async function postSubmission(req, res) {
    const user = res.locals.authUser;
    if (!user) {
        sendError(res, "Not authenticated", 401, { code: "UNAUTHORIZED" });
        return;
    }
    const sourceCode = typeof req.body.sourceCode === "string"
        ? req.body.sourceCode
        : typeof req.body.code === "string"
            ? req.body.code
            : "";
    const row = await createSubmission({
        userId: user.id,
        problemId: req.body.problemId,
        language: req.body.language,
        sourceCode,
    });
    if (!row) {
        sendError(res, "Problem not found", 404, { code: "NOT_FOUND" });
        return;
    }
    sendOk(res, {
        submission: {
            id: row.id,
            status: verdictToApiStatus(row.verdict),
            verdict: row.verdict,
            language: row.language,
            runtime: row.runtime,
            memory: row.memory,
            createdAt: row.createdAt,
            problem: row.problem,
        },
    }, 201);
}
//# sourceMappingURL=submission.controller.js.map