import { vocabularyService, addWordService, removeWordService, addWordToPersonalVocabularyService, removeWordFromPersonalVocabularyService } from "../service/vocabulary-service.js";

const getVocabulary = async (req, res, next) => {
    try {
        const { page, limit, wordClass, topic, alphabet, difficulty, findWord, email, siteLang, learnLang } = req.body;
        const words = await vocabularyService({ page, limit, wordClass, topic, alphabet, difficulty, findWord, email, siteLang, learnLang });

        return res.json(words);
    } catch (e) {
        next(e);
    }
}

const addWord = async (req, res, next) => {
    try {
        const { word, siteLang, learnLang } = req.body;
        const result = await addWordService({ word, siteLang, learnLang });

        return res.json(result);
    } catch (e) {
        next(e);
    }
}

const removeWord = async (req, res, next) => {
    try {
        const { word, siteLang, learnLang } = req.body;
        const result = await removeWordService({ word, siteLang, learnLang });

        return res.json(result);
    } catch (e) {
        next(e);
    }
}

const addWordToPersonalVocabulary = async (req, res, next) => {
    try {
        const { words, email } = req.body;
        const userData = await addWordToPersonalVocabularyService({ words, email });

        return res.json(userData);
    } catch (e) {
        next(e);
    }
}

const removeWordFromPersonalVocabulary = async (req, res, next) => {
    try {
        const { words, email } = req.body;
        const userData = await removeWordFromPersonalVocabularyService({ words, email });

        return res.json(userData);
    } catch (e) {
        next(e);
    }
}

export { getVocabulary, addWord, removeWord, addWordToPersonalVocabulary, removeWordFromPersonalVocabulary };