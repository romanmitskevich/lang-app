import { registrationService, activateUserService, authorizationService, logoutService, refreshService, getUsersService, banUserService, getUserStatusService, setSiteLangService, setLearnLangService } from "../service/user-service.js";
import { COOKIE_MAX_AGE_IN_MILLISECONDS, errorsLanguages } from "../utils/constants.js";
import { validationResult } from "express-validator";
import { ApiError } from "../exceptions/send-error.js";

const registration = async (req, res, next) => {
    try {
        const siteLang = req.headers.sitelang;
        const learnLang = req.headers.learnlang;

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return next(ApiError.BadRequest(`${errorsLanguages.validationError[siteLang]}`, errors));
        }

        const { email, username, password } = req.body;
        const userData = await registrationService(email, username, password, siteLang, learnLang);
        res.cookie("refreshToken", userData.refreshToken, { maxAge: COOKIE_MAX_AGE_IN_MILLISECONDS, httpOnly: true });

        return res.json(userData);
    } catch (e) {
        next(e);
    }
}

const authorization = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const lang = req.headers.sitelang;
        const userData = await authorizationService(email, password, lang);
        res.cookie("refreshToken", userData.refreshToken, { maxAge: COOKIE_MAX_AGE_IN_MILLISECONDS, httpOnly: true });

        return res.json(userData);
    } catch (e) {
        next(e);
    }
}

const logout = async (req, res, next) => {
    try {
        const { refreshtoken } = req.cookies;
        const token = await logoutService(refreshtoken);
        res.clearCookie("refreshToken");

        return res.json(token);
    } catch (e) {
        next(e);
    }
}

const activate = async (req, res, next) => {
    try {
        const activationLink = req.params.link;
        const lang = req.headers.sitelang;
        await activateUserService(activationLink, lang);

        return res.redirect(process.env.CLIENT_URL);
    } catch (e) {
        next(e);
    }
}

const refresh = async (req, res, next) => {
    try {
        const { refreshToken } = req.cookies;
        const lang = req.headers.sitelang;
        const userData = await refreshService(refreshToken, lang);
        res.cookie("refreshToken", userData.refreshToken, { maxAge: COOKIE_MAX_AGE_IN_MILLISECONDS, httpOnly: true });

        return res.json(userData);
    } catch (e) {
        next(e);
    }
}

const getUsers = async (req, res, next) => {
    try {
        const users = await getUsersService();

        return res.json(users);
    } catch (e) {
        next(e);
    }
}

const banUser = async (req, res, next) => {
    try {
        const { email } = req.body;
        const lang = req.headers.sitelang;
        const users = await banUserService({ email }, lang);

        return res.json(users);
    } catch (e) {
        next(e);
    }
}

const getUserStatus = async (req, res, next) => {
    try {
        const { email } = req.body;
        const lang = req.headers.sitelang;
        const userData = await getUserStatusService({ email }, lang);

        return res.json(userData);
    } catch (e) {
        next(e);
    }
}

const setSiteLang = async (req, res, next) => {
    try {
        const { email, siteLang } = req.body;
        const userData = await setSiteLangService({ email, siteLang });

        return res.json(userData);
    } catch (e) {
        next(e);
    }
}

const setLearnLang = async (req, res, next) => {
    try {
        const { email, learnLang } = req.body;
        const lang = req.headers.sitelang;
        const userData = await setLearnLangService({ email, learnLang }, lang);

        return res.json(userData);
    } catch (e) {
        next(e);
    }
}

export { registration, authorization, logout, activate, refresh, getUsers, banUser, getUserStatus, setSiteLang, setLearnLang };