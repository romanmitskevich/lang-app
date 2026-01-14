import api from "../http";
import { ROUTHES } from "../utils/constants";

const registration = async ({ email, username, password }) => {
    return api.post(ROUTHES.REGISTRATION, { email, username, password });
}

const authorization = async ({ email, password }) => {
    return api.post(ROUTHES.AUTHORIZATION, { email, password });
}

const logout = async () => {
    return api.post(ROUTHES.LOGOUT);
}

const setScore = async ({ score, email }) => {
    return api.put(ROUTHES.SCORE, { score, email });
}

const addWordToPersonalVocabulary = async ({ words, email }) => {
    return api.post(ROUTHES.ADD_WORD_TO_PERSONAL_VOCABULARY, { words, email });
}

const removeWordFromPersonalVocabulary = async ({ words, email }) => {
    return api.post(ROUTHES.REMOVE_WORD_FROM_PERSONAL_VOCABULARY, { words, email });
}

const getUsers = async () => {
    return api.get(ROUTHES.RATING);
}

const banUser = async ({ email }) => {
    return api.post(ROUTHES.BAN_USER, { email });
}

const getUserStatus = async ({ email }) => {
    return api.post(ROUTHES.USER_STATUS, { email });
}

export { registration, authorization, logout, setScore, addWordToPersonalVocabulary, removeWordFromPersonalVocabulary, getUsers, banUser, getUserStatus };