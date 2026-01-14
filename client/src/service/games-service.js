import api from "../http";
import { ROUTHES } from "../utils/constants.js";

const getWords = async ({ difficulty, size, maxLength, mode }) => {
    return api.post(ROUTHES.GET_WORDS, { difficulty, size, maxLength, mode });
}

const getSentences = async ({ difficulty, size }) => {
    return api.post(ROUTHES.SECOND_GAME, { difficulty, size });
}

export { getWords, getSentences };