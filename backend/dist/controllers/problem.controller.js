import { prisma } from "../lib/prisma.js";
export async function getProblems(req, res) {
    try {
        const problems = await prisma.problem.findMany({
            where: {
                isPublished: true,
            },
            orderBy: {
                createdAt: "asc",
            },
        });
        return res.json({
            ok: true,
            data: problems,
        });
    }
    catch (error) {
        console.error("[getProblems]", error);
        return res.status(500).json({
            ok: false,
            error: "Something went wrong",
            code: "INTERNAL",
        });
    }
}
export async function getProblemBySlug(req, res) {
    try {
        const slugParam = req.params.slug;
        const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;
        if (!slug) {
            return res.status(400).json({ ok: false, error: "Missing slug" });
        }
        const problem = await prisma.problem.findFirst({
            where: {
                slug,
                isPublished: true,
            },
        });
        if (!problem) {
            return res.status(404).json({
                ok: false,
                error: "Problem not found",
            });
        }
        return res.json({
            ok: true,
            data: problem,
        });
    }
    catch (error) {
        console.error("[getProblemBySlug]", error);
        return res.status(500).json({
            ok: false,
            error: "Something went wrong",
            code: "INTERNAL",
        });
    }
}
//# sourceMappingURL=problem.controller.js.map