import { sendError, sendOk } from "../lib/http.js";
import { ExecutionError, executeSampleTests, executeSource, runUserCodeLegacy, } from "../services/execution.service.js";
export async function postExecute(req, res) {
    try {
        const { language, sourceCode, stdin } = req.body;
        const data = await executeSource({ language, sourceCode, stdin });
        sendOk(res, data);
    }
    catch (err) {
        if (err instanceof ExecutionError) {
            sendError(res, err.message, err.status, { code: err.code });
            return;
        }
        console.error("[execute]", err);
        sendError(res, "Execution failed", 500, { code: "EXECUTION_INTERNAL" });
    }
}
export async function postRun(req, res) {
    try {
        const { language, code, stdin } = req.body;
        const result = await runUserCodeLegacy({ language, code, stdin });
        sendOk(res, result);
    }
    catch (err) {
        if (err instanceof ExecutionError) {
            sendError(res, err.message, err.status, { code: err.code });
            return;
        }
        console.error("[execution.run]", err);
        sendError(res, "Execution failed", 500, { code: "EXECUTION_INTERNAL" });
    }
}
export async function postSampleTests(req, res) {
    try {
        const { language, sourceCode, problemId } = req.body;
        const data = await executeSampleTests({ language, sourceCode, problemId });
        sendOk(res, data);
    }
    catch (err) {
        if (err instanceof ExecutionError) {
            sendError(res, err.message, err.status, { code: err.code });
            return;
        }
        console.error("[execution.samples]", err);
        sendError(res, "Sample test run failed", 500, { code: "EXECUTION_INTERNAL" });
    }
}
//# sourceMappingURL=execution.controller.js.map