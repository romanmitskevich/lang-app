import api from "../http";
import { ROUTHES } from "../utils/constants";

const getVocabulary = async ({ page, limit, wordClass, topic, alphabet, difficulty, findWord, email, siteLang, learnLang }) => {
    return api.post(ROUTHES.VOCABULARY, { page, limit, wordClass, topic, alphabet, difficulty, findWord, email, siteLang, learnLang });
}

const addWord = async ({ word, siteLang, learnLang }) => {
    return api.post(ROUTHES.ADD_WORD, { word, siteLang, learnLang });
}

const removeWord = async ({ word, siteLang, learnLang }) => {
    return api.post(ROUTHES.REMOVE_WORD, { word, siteLang, learnLang });
}

export { getVocabulary, addWord, removeWord };