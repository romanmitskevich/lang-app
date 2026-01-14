import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAmountSelector, useCurrentAlphabetSelector, useCurrentDifficultySelector, useCurrentInputSelector, useCurrentPageSelector, useCurrentTopicSelector, useCurrentWordClassSelector, useLimitSelector, useLoadingVocabularySelector, usePersonalVocabularySelector, useWordsSelector } from "../../store/selectors/vocabularySelectors";
import { useUserEmailSelector, useUserWordsSelector, useLearnLangSelector, useSiteLangSelector } from "../../store/selectors/authorizationSelector";
import { fetchGetVocabulary } from "../../store/thunks/vocabularyThunks/fetchGetVocabulary";
import Word from "../Word";
import { useLocation } from "react-router-dom";
import { vocabularySlice } from "../../store/slices/vocabularySlice";
import Loader from "../Loader";

const WordsList = () => {
    const dispatch = useDispatch();
    const location = useLocation();

    const userEmail = useSelector(useUserEmailSelector);
    const userWords = useSelector(useUserWordsSelector);
    const isLoading = useSelector(useLoadingVocabularySelector);
    const { setPersonalVocabulary } = vocabularySlice.actions;

    if (location.state?.personal) {
        dispatch(setPersonalVocabulary({ personalVocabulary: userEmail }));
        location.state.personal = false;
    }

    const words = useSelector(useWordsSelector);
    const limit = useSelector(useLimitSelector);
    const amount = useSelector(useAmountSelector);
    const currentWordClass = useSelector(useCurrentWordClassSelector);
    const currentTopic = useSelector(useCurrentTopicSelector);
    const currentDifficulty = useSelector(useCurrentDifficultySelector);
    const currentAlphabet = useSelector(useCurrentAlphabetSelector);
    const currentPage = useSelector(useCurrentPageSelector);
    const personalVocabulary = useSelector(usePersonalVocabularySelector);
    const currentInput = useSelector(useCurrentInputSelector);
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);

    useEffect(() => {
        const dataObj = {
            page: currentPage,
            limit: limit,
            wordClass: currentWordClass,
            topic: currentTopic,
            alphabet: currentAlphabet,
            difficulty: currentDifficulty,
            findWord: currentInput,
            email: personalVocabulary,
            siteLang: siteLang,
            learnLang: learnLang
        }

        dispatch(fetchGetVocabulary(dataObj));
    }, [dispatch, currentPage, limit, currentWordClass, currentTopic, currentAlphabet, currentDifficulty, currentInput, personalVocabulary, amount, userWords, siteLang, learnLang]);

    const checkWord = (word) => {
        if (personalVocabulary) {
            return "✘";
        } else if (userWords?.includes(word._id)) {
            return "✔";
        } else {
            return "✚";
        }
    }

    return (
        <div className="w-full flex flex-col items-center justify-between">
            {isLoading && <Loader position={"w-full absolute top-1/2"} />}
            {words?.map(word => {
                return (
                    <Word key={word._id} word={word} button={checkWord(word)} />
                );
            })}
        </div>
    )
}

export default React.memo(WordsList);