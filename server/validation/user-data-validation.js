import { check } from "express-validator";
import { errorsLanguages } from "../utils/constants.js";

export const registrationValidation = [
    check("email", ((_, { req }) => {
        return errorsLanguages.emailValidatorError[req.headers.sitelang];
    })).isEmail(),
    check("username", ((_, { req }) => {
        return errorsLanguages.usernameValidatorError[req.headers.sitelang];
    })).isLength({ min: 3, max: 50 }),
    check("password", ((_, { req }) => {
        return errorsLanguages.passwordValidatorError[req.headers.sitelang];
    })).isLength({ min: 6, max: 40 })
];