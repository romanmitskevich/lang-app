import wordModel from "../models/word.js";
import user from "../models/user.js";
import wordClassModel from "../models/wordClass.js";
import topicModel from "../models/topic.js";

const vocabularyService = async ({ page, limit, wordClass, topic, alphabet, difficulty, findWord, email, siteLang, learnLang }) => {
    const findObj = {};
    let userInDB;

    if (email) userInDB = await user.findOne({ email });
    if (userInDB) findObj._id = userInDB.words;

    if (topic !== 0) findObj.topic = topic;
    if (difficulty !== 0) findObj.difficulty = difficulty;
    if (wordClass !== 0) findObj.wordClass = wordClass;
    if (findWord !== "") findObj.$or = [{ [learnLang]: { $regex: findWord } }, { [siteLang]: { $regex: findWord } }];

    const allWords = await wordModel.find(findObj);
    const allWordClasses = await wordClassModel.find().sort({ order: 1 });
    const allTopics = await topicModel.find().sort({ order: 1 });

    const vocabulary = await wordModel.find(findObj).limit(limit).skip((page - 1) * limit).sort({ [learnLang]: alphabet });

    return {
        vocabulary,
        amount: allWords.length,
        allWordClasses: allWordClasses.map(item => item.wordClass[siteLang]),
        allTopics: allTopics.map(item => item.topic[siteLang])
    };
}

const addWordService = async ({ word, siteLang, learnLang }) => {
    const result = await wordModel.findOneAndUpdate({ $or: [{ [learnLang]: word[learnLang] }, { [siteLang]: word[siteLang] }] }, word);

    if (!result) {
        return await wordModel.create(word);
    }

    return result;
}

const removeWordService = async ({ word, siteLang, learnLang }) => {
    const result = await wordModel.deleteOne({ $or: [{ [learnLang]: word.word }, { [siteLang]: word.word }] });

    return { deleted: result.deletedCount };
}

const addWordToPersonalVocabularyService = async ({ words, email }) => {
    const userInDB = await user.findOneAndUpdate({ email }, { $addToSet: { words: { $each: words } } }, { returnDocument: "after" });

    return { words: userInDB.words };
}

const removeWordFromPersonalVocabularyService = async ({ words, email }) => {
    const userInDB = await user.findOneAndUpdate({ email }, { $pullAll: { words: words } }, { returnDocument: "after" });

    return { words: userInDB.words };
}

export { vocabularyService, addWordService, removeWordService, addWordToPersonalVocabularyService, removeWordFromPersonalVocabularyService };