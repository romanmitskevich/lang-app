import user from "../models/user.js";
import bcrypt from "bcrypt";
import { v4 } from "uuid";
import { sendActivationLink } from "./mail-service.js";
import { generateTokens, saveTokenToDB, removeTokenFromDB, findTokenInDB, validateRefreshToken } from "./token-service.js";
import { ApiError } from "../exceptions/send-error.js";
import JsonWebTokenError from "jsonwebtoken";
import { errorsLanguages } from "../utils/constants.js";

const registrationService = async (email, username, password, siteLang, learnLang) => {
    const candidate = await user.findOne({ email });
    if (candidate) {
        throw ApiError.BadRequest(`${errorsLanguages.emailExist[siteLang]}`, { email: `${errorsLanguages.emailExist[siteLang]}` });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const activationLink = v4();
    const newUser = await user.create({ email, username, password: hashedPassword, activationLink, siteLang, learnLang });

    await sendActivationLink(email, `${process.env.SITE_URL}/api/activate/${activationLink}`, siteLang);

    const userDTO = {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        isActivated: newUser.isActivated,
        score: newUser.score,
        words: newUser.words,
        role: newUser.role,
        banned: newUser.banned,
        siteLang: newUser.siteLang,
        learnLang: newUser.learnLang
    };
    const tokens = generateTokens(userDTO);
    await saveTokenToDB(newUser._id, tokens.refreshToken);

    return { ...tokens, user: userDTO };
}

const activateUserService = async (activationLink, lang) => {
    const newUser = await user.findOne({ activationLink });
    if (!newUser) {
        throw ApiError.BadRequest(`${errorsLanguages.activationLinkError[lang]}`)
    }

    newUser.isActivated = true;
    await newUser.save();
}

const authorizationService = async (email, password, lang) => {
    const userInDB = await user.findOne({ email });
    if (!userInDB) {
        throw ApiError.BadRequest(`${errorsLanguages.emailNotExist[lang]}`, { email: `${errorsLanguages.emailNotExist[lang]}` });
    }

    const isPasswordsEqual = await bcrypt.compare(password, userInDB.password);

    if (!isPasswordsEqual) {
        throw ApiError.BadRequest(`${errorsLanguages.passwordError[lang]}`, { password: `${errorsLanguages.passwordError[lang]}` });
    }

    const userDTO = {
        id: userInDB._id,
        username: userInDB.username,
        email: userInDB.email,
        isActivated: userInDB.isActivated,
        score: userInDB.score,
        words: userInDB.words,
        role: userInDB.role,
        banned: userInDB.banned,
        siteLang: userInDB.siteLang,
        learnLang: userInDB.learnLang
    };
    const tokens = generateTokens(userDTO);
    await saveTokenToDB(userInDB._id, tokens.refreshToken);

    return { ...tokens, user: userDTO };
}

const logoutService = async (refreshToken) => {
    const token = await removeTokenFromDB(refreshToken);

    return token;
}

const refreshService = async (refreshToken, lang) => {
    if (!refreshToken) {
        throw ApiError.UnauthorizedUserError(lang);
    }

    const userData = validateRefreshToken(refreshToken);
    const tokenInDB = await findTokenInDB(refreshToken);
    if (userData instanceof JsonWebTokenError.TokenExpiredError || !tokenInDB) {
        throw ApiError.UnauthorizedUserError(lang);
    }

    const userInDB = await user.findById(userData.id);

    const userDTO = {
        id: userInDB._id,
        username: userInDB.username,
        email: userInDB.email,
        isActivated: userInDB.isActivated,
        score: userInDB.score,
        words: userInDB.words,
        role: userInDB.role,
        banned: userInDB.banned,
        siteLang: userInDB.siteLang,
        learnLang: userInDB.learnLang
    };
    const tokens = generateTokens(userDTO);

    await saveTokenToDB(userInDB._id, tokens.refreshToken);

    return { ...tokens, user: userDTO };
}

const getUsersService = async () => {
    const users = await user.find().sort({ score: -1 });

    const usersDTO = users.map((userFromDB) => ({ email: userFromDB.email, username: userFromDB.username, score: userFromDB.score, banned: userFromDB.banned }));

    return { users: usersDTO };
}

const banUserService = async ({ email }, lang) => {
    const userInDB = await user.findOne({ email });
    if (!userInDB) {
        throw ApiError.BadRequest(`${errorsLanguages.emailNotExist[lang]}`, { email: `${errorsLanguages.emailNotExist[lang]}` });
    }

    userInDB.banned = !userInDB.banned;
    await userInDB.save();
}

const getUserStatusService = async ({ email }, lang) => {
    const userInDB = await user.findOne({ email });
    if (!userInDB) {
        throw ApiError.BadRequest(`${errorsLanguages.emailNotExist[lang]}`, { email: `${errorsLanguages.emailNotExist[lang]}` });
    }

    return { banned: userInDB.banned, isActivated: userInDB.isActivated };
}

const setSiteLangService = async ({ email, siteLang }) => {
    const userInDB = await user.findOne({ email });
    if (!userInDB) {
        throw ApiError.BadRequest(`${errorsLanguages.emailNotExist[siteLang]}`, { email: `${errorsLanguages.emailNotExist[siteLang]}` });
    }

    userInDB.siteLang = siteLang;
    await userInDB.save();
}

const setLearnLangService = async ({ email, learnLang }, lang) => {
    const userInDB = await user.findOne({ email });
    if (!userInDB) {
        throw ApiError.BadRequest(`${errorsLanguages.emailNotExist[lang]}`, { email: `${errorsLanguages.emailNotExist[lang]}` });
    }

    userInDB.learnLang = learnLang;
    await userInDB.save();
}

export { registrationService, activateUserService, authorizationService, logoutService, refreshService, getUsersService, banUserService, getUserStatusService, setSiteLangService, setLearnLangService };