import word from "../models/word.js";
import sentence from "../models/sentence.js";
import user from "../models/user.js";
import { ApiError } from "../exceptions/send-error.js";
import { errorsLanguages } from "../utils/constants.js";

const wordsService = async ({ difficulty, size, maxLength, mode }, learnLang) => {
    let words = [];

    if (maxLength < 0) {
        words = await word.aggregate([{ $match: { difficulty } }, { $sample: { size } }]);
    } else {
        words = await word.aggregate([{ $match: { $and: [{ difficulty }, { $expr: { $lte: [{ $strLenCP: `$${learnLang}` }, maxLength] } }] } }, { $sample: { size } }]);
    }

    if (mode === "selection") {
        const ninWords = words.map(word => word._id);
        const randomWords = await word.aggregate([{ $match: { _id: { $nin: ninWords } } }, { $sample: { size: size * 5 } }]);
        const selection = [];
        let i = 0;

        while (randomWords.length > 0) {
            selection.push([words[i], ...randomWords.splice(0, 5)]);
            i++;
        }

        return { words: selection };
    }

    return { words };
}

const sentencesService = async ({ difficulty, size }) => {
    const sentences = await sentence.aggregate([{ $match: { difficulty } }, { $sample: { size } }]);

    return { sentences };
}

const setScoreService = async ({ score, email }, lang) => {
    const userInDB = await user.findOne({ email });
    if (!userInDB) {
        throw ApiError.BadRequest(`${errorsLanguages.emailNotExist[lang]}`, { email: `${errorsLanguages.emailNotExist[lang]}` });
    }

    userInDB.score += score;
    await userInDB.save();

    return { score: userInDB.score };
}

export { wordsService, sentencesService, setScoreService };