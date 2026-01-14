import { errorsLanguages } from "../utils/constants.js";

export class ApiError extends Error {
    status;
    errors;
    constructor(status, message, errors = []) {
        super(message);
        this.status = status;
        this.errors = errors;
    }

    static UnauthorizedUserError(lang) {
        return new ApiError(401, `${errorsLanguages.nonAuthorized[lang]}`);
    }

    static BadRequest(message, errors) {
        return new ApiError(400, message, errors);
    }
}