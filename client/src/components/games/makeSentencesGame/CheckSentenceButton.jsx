import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useUserEmailSelector, useLearnLangSelector, useSiteLangSelector } from "../../../store/selectors/authorizationSelector";
import { useCheckSentenceSelector, useCurrentIndexSelector, useCurrentUserScoreSelector, useGamesDifficultySelector, useGamesSentencesSelector, useLoadingGamesSelector, useUserAnswersSelector } from "../../../store/selectors/gamesSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import { fetchSetScore } from "../../../store/thunks/authThunks/fetchSetScore";
import { orangeButton, transition } from "../../../utils/tailwind_classes";

const CheckSentenceButton = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);
    const sentences = useSelector(useGamesSentencesSelector);
    const userAnswers = useSelector(useUserAnswersSelector);
    const currentIndex = useSelector(useCurrentIndexSelector);
    const currentUserScore = useSelector(useCurrentUserScoreSelector);
    const currentDifficulty = useSelector(useGamesDifficultySelector);
    const checkSentence = useSelector(useCheckSentenceSelector);
    const isLoading = useSelector(useLoadingGamesSelector);
    const userEmail = useSelector(useUserEmailSelector);

    const { setCurrentWords, setUserError, setCurrentUserScore, setCurrentTask, setCurrentIndex, setUserAnswers, setEndGameState, setCheckSentence } = gamesSlice.actions;

    const onCheckSentence = () => {
        dispatch(setCheckSentence({ checkSentence: true }));
        if (userAnswers.join(" ") === sentences[currentIndex]?.[learnLang]) {
            dispatch(setUserError({ userError: false }));
            dispatch(setCurrentUserScore({ currentUserScore: currentUserScore + 1 }));
        } else {
            dispatch(setUserError({ userError: true }));
        }
    }

    const endGame = () => {
        updateScore();
        dispatch(setEndGameState());
    }

    const updateScore = async () => {
        await dispatch(fetchSetScore({ score: currentUserScore * currentDifficulty * 4 - ((currentDifficulty * 5 - currentUserScore) * currentDifficulty * 4), email: userEmail }));
    }

    const onNextSentence = () => {
        dispatch(setCheckSentence({ checkSentence: false }));
        if (currentIndex + 1 === sentences.length) {
            endGame();
        } else {
            dispatch(setCurrentTask({ currentTask: sentences[currentIndex + 1]?.[siteLang] }));
            dispatch(setCurrentWords({ currentWords: sentences[currentIndex + 1]?.[learnLang].split(" ").sort(() => Math.random() - 0.5) }));
            dispatch(setUserAnswers({ userAnswers: [] }));
            dispatch(setCurrentIndex());
        }
    }

    return (
        <>
            <button onClick={checkSentence ? onNextSentence : onCheckSentence} className={`min-w-52 h-12 ${orangeButton} ${transition}`} disabled={isLoading}>{checkSentence ? t("games.nextButton") : t("games.checkButton")}</button>
        </>
    )
}

export default CheckSentenceButton;