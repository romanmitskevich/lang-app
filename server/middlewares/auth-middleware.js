import { ApiError } from "../exceptions/send-error.js";
import { validateAccessToken } from "../service/token-service.js";
import JsonWebTokenError from "jsonwebtoken";

export const authorizationMiddleware = async (req, res, next) => {
    const lang = req.headers.sitelang;

    try {
        const authorizationHeader = req.headers.authorization;
        if (!authorizationHeader) {
            return next(ApiError.UnauthorizedUserError(lang));
        }

        const accessToken = authorizationHeader.split(" ")[1];
        if (!accessToken) {
            return next(ApiError.UnauthorizedUserError(lang));
        }

        const userData = validateAccessToken(accessToken);
        if (userData instanceof JsonWebTokenError.TokenExpiredError) {
            return next(ApiError.UnauthorizedUserError(lang));
        }

        req.user = userData;
        next();
    } catch (e) {
        return next(ApiError.UnauthorizedUserError(lang));
    }
}