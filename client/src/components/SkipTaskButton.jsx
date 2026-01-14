import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useCheckSentenceSelector, useCurrentIndexSelector, useGamesSentencesSelector, useGamesWordsSelector, useLoadingGamesSelector } from "../store/selectors/gamesSelector";
import { gamesSlice } from "../store/slices/gamesSlice";
import { transition, transparentButton } from "../utils/tailwind_classes";
import { useLearnLangSelector, useSiteLangSelector } from "../store/selectors/authorizationSelector";

const SkipTaskButton = ({ game }) => {
    const { t } = useTranslation();

    const dispatch = useDispatch();
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);
    const isLoading = useSelector(useLoadingGamesSelector);
    const words = useSelector(useGamesWordsSelector);
    const sentences = useSelector(useGamesSentencesSelector);
    const currentIndex = useSelector(useCurrentIndexSelector);
    const checkSentence = useSelector(useCheckSentenceSelector);

    const { setUserInput, setWords, setSentences, setCurrentTask, setCurrentWords, setUserAnswers } = gamesSlice.actions;

    const [disabled, setDisabled] = useState(false);

    const onSkipTask = () => {
        dispatch(setCurrentTask({ currentTask: words[currentIndex + 1]?.[learnLang] }));
        dispatch(setUserInput({ userInput: "" }));
        dispatch(setWords({ words: [...words, words[currentIndex]].filter((_, index) => index !== currentIndex) }));

        if (currentIndex + 2 === words.length) {
            setDisabled(true);
        }
    }

    const onSkipSentence = () => {
        dispatch(setUserAnswers({ userAnswers: [] }));
        dispatch(setCurrentTask({ currentTask: sentences[currentIndex + 1]?.[siteLang] }));
        dispatch(setCurrentWords({ currentWords: sentences[currentIndex + 1]?.[learnLang].split(" ").sort(() => Math.random() - 0.5) }));
        dispatch(setSentences({ sentences: [...sentences, sentences[currentIndex]].filter((_, index) => index !== currentIndex) }));

        if (currentIndex + 2 === sentences.length) {
            setDisabled(true);
        }
    }

    return (
        <button onClick={game === 1 ? onSkipTask : onSkipSentence} className={`min-w-52 h-12 ${transparentButton} ${transition}`} disabled={isLoading || disabled || checkSentence}>{t("games.skipButton")}</button>
    )
}

export default SkipTaskButton;