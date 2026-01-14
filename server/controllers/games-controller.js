import { wordsService, sentencesService, setScoreService } from "../service/games-service.js";

const getWords = async (req, res, next) => {
    try {
        const { difficulty, size, maxLength, mode } = req.body;
        const learnLang = req.headers.learnlang;
        const words = await wordsService({ difficulty, size, maxLength, mode }, learnLang);

        return res.json(words);
    } catch (e) {
        next(e);
    }
}

const getSentences = async (req, res, next) => {
    try {
        const { difficulty, size } = req.body;
        const sentences = await sentencesService({ difficulty, size });

        return res.json(sentences);
    } catch (e) {
        next(e);
    }
}

const setScore = async (req, res, next) => {
    try {
        const { score, email } = req.body;
        const lang = req.headers.sitelang;
        const userData = await setScoreService({ score, email }, lang);

        return res.json(userData);
    } catch (e) {
        next(e);
    }
}

export { getWords, getSentences, setScore };