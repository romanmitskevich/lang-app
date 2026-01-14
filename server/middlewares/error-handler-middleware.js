import { ApiError } from "../exceptions/send-error.js";
import { errorsLanguages } from "../utils/constants.js";

export const errorHandlerMiddleware = (err, req, res, next) => {
    const lang = req.headers.sitelang;

    if (err instanceof ApiError) {
        return res.status(err.status).json({ message: err.message, errors: err.errors });
    }

    return res.status(500).json({ message: `${errorsLanguages.serverError[lang]}` });
}