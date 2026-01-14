import { useDispatch, useSelector } from "react-redux";
import { useUserEmailSelector, useLearnLangSelector, useSiteLangSelector } from "../../../store/selectors/authorizationSelector";
import { useCurrentIndexSelector, useCurrentUserScoreSelector, useGamesDifficultySelector, useGamesWordsSelector, useLoadingGamesSelector, useUserAnswersSelector, useUserInputSelector } from "../../../store/selectors/gamesSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import { fetchSetScore } from "../../../store/thunks/authThunks/fetchSetScore";
import { gamesUserInput, orangeButton, transition } from "../../../utils/tailwind_classes";
import capitalize from "lodash/capitalize";
import { useTranslation } from "react-i18next";

const UserTranslation = ({ view }) => {
    const { t } = useTranslation();

    const dispatch = useDispatch();
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);
    const words = useSelector(useGamesWordsSelector);
    const currentIndex = useSelector(useCurrentIndexSelector);
    const userInput = useSelector(useUserInputSelector);
    const currentDifficulty = useSelector(useGamesDifficultySelector);
    const currentUserScore = useSelector(useCurrentUserScoreSelector);
    const userAnswers = useSelector(useUserAnswersSelector);
    const isLoading = useSelector(useLoadingGamesSelector);
    const userEmail = useSelector(useUserEmailSelector);

    const { setUserInput, setUserAnswers, setCurrentUserScore, setEndGameState, setCurrentTask, setCurrentIndex } = gamesSlice.actions;

    const onInputChange = (e) => {
        dispatch(setUserInput({ userInput: capitalize(e.target.value.trim()) }));
    }

    const endGame = () => {
        updateScore();
        dispatch(setEndGameState());
    }

    const updateScore = async () => {
        await dispatch(fetchSetScore({ score: currentUserScore + currentDifficulty * 2 - ((currentDifficulty * 5 - (userAnswers.length + 1)) * currentDifficulty * 2), email: userEmail }));
    }

    const onCorrectAnswer = () => {
        dispatch(setUserAnswers({ userAnswers: [...userAnswers, [userInput, 1]] }));
        dispatch(setCurrentUserScore({ currentUserScore: currentUserScore + currentDifficulty * 2 }));

        setNextWord();
    }

    const onFixWord = async (e) => {
        if (e.code === "Enter" || e.target.textContent === t('games.nextButton')) {
            if (userInput === words[currentIndex]?.[siteLang]) {
                onCorrectAnswer();
            } else {
                dispatch(setCurrentUserScore({ currentUserScore: currentUserScore - currentDifficulty * 2 }));
                dispatch(setUserAnswers({ userAnswers: [...userAnswers, [userInput || t('games.noAnswer'), 0]] }));
                setNextWord();
            }

            if (userAnswers.length + 1 === currentDifficulty * 5) {
                endGame();
            }
        }
    }

    const setNextWord = () => {
        dispatch(setCurrentTask({ currentTask: words[currentIndex + 1]?.[learnLang] }));
        dispatch(setCurrentIndex());
        dispatch(setUserInput({ userInput: "" }));
    }

    return (
        <>
            {view === "input" && <input onKeyDown={onFixWord} value={userInput} onChange={onInputChange} className={`w-full md:w-4/5 p-1 ${gamesUserInput} ${transition}`} placeholder={t('games.inputPlaceholder')} maxLength={40} disabled={isLoading}></input>}
            {view === "button" && <button onClick={onFixWord} className={`min-w-52 h-12 ${orangeButton} ${transition}`} disabled={isLoading}>{t('games.nextButton')}</button>}
        </>
    )
}

export default UserTranslation;