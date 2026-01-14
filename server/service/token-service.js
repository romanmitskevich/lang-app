import jwt from "jsonwebtoken";
import token from "../models/token.js";

const generateTokens = (payload) => {
    const accessToken = jwt.sign(payload, process.env.SECRET_ACCESS_TOKEN, { expiresIn: "1h" });
    const refreshToken = jwt.sign(payload, process.env.SECRET_REFRESH_TOKEN, { expiresIn: "30d" });

    return {
        accessToken,
        refreshToken
    }
}

const saveTokenToDB = async (userID, refreshToken) => {
    const tokenInDB = await token.findOne({ user: userID });
    if (tokenInDB) {
        tokenInDB.refreshToken = refreshToken;
        return tokenInDB.save();
    }

    const newToken = await token.create({ user: userID, refreshToken });

    return newToken;
}

const validateAccessToken = (token) => {
    try {
        const checkToken = jwt.verify(token, process.env.SECRET_ACCESS_TOKEN);

        return checkToken;
    } catch (e) {
        return e;
    }
}

const validateRefreshToken = (token) => {
    try {
        const checkToken = jwt.verify(token, process.env.SECRET_REFRESH_TOKEN);

        return checkToken;
    } catch (e) {
        return e;
    }
}

const removeTokenFromDB = async (refreshToken) => {
    const tokenData = await token.deleteOne({ refreshToken });

    return tokenData;
}

const findTokenInDB = async (refreshToken) => {
    const tokenData = await token.findOne({ refreshToken });

    return tokenData;
}

export { generateTokens, saveTokenToDB, removeTokenFromDB, findTokenInDB, validateAccessToken, validateRefreshToken };