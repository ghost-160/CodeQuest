import { resolveUserFromRequest } from "../services/auth.service.js";
/**
 * Attaches `res.locals.authUser` when a valid session exists; otherwise continues without error.
 */
export const optionalAuth = async (req, res, next) => {
    try {
        const user = await resolveUserFromRequest(req, res);
        if (user)
            res.locals.authUser = user;
        next();
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=optional-auth.js.map