import { useDispatch, useSelector } from "react-redux";
import { useUserEmailSelector } from "../../../store/selectors/authorizationSelector";
import { useCurrentUserScoreSelector, useCurrentWordsSelector, useGamesDifficultySelector, useLoadingGamesSelector, useMatrixSelector, useUserAnswersSelector, useUserInputSelector } from "../../../store/selectors/gamesSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import { fetchSetScore } from "../../../store/thunks/authThunks/fetchSetScore";
import { shuffleArray } from "../../../helpers/shuffle-array";
import { gamesUserInput, transition, transparentButton } from "../../../utils/tailwind_classes";
import capitalize from "lodash/capitalize";
import { useTranslation } from "react-i18next";

const UserAnswer = ({ view }) => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const currentWords = useSelector(useCurrentWordsSelector);
    const matrix = useSelector(useMatrixSelector);
    const userInput = useSelector(useUserInputSelector);
    const currentDifficulty = useSelector(useGamesDifficultySelector);
    const currentUserScore = useSelector(useCurrentUserScoreSelector);
    const userAnswers = useSelector(useUserAnswersSelector);
    const isLoading = useSelector(useLoadingGamesSelector);
    const userEmail = useSelector(useUserEmailSelector);

    const { setUserInput, setUserError, setUserAnswers, setCurrentUserScore, setCurrentWords, setMatrix, setEndGameState } = gamesSlice.actions;

    const onInputChange = (e) => {
        dispatch(setUserInput({ userInput: capitalize(e.target.value.trim()) }));
    }

    const endGame = () => {
        updateScore();
        dispatch(setEndGameState());
    }

    const updateScore = async () => {
        await dispatch(fetchSetScore({ score: currentUserScore + currentDifficulty * 6 - ((currentDifficulty * 4 - (userAnswers.length + 1)) * currentDifficulty * 6), email: userEmail }));
    }

    const onCorrectAnswer = () => {
        dispatch(setUserError({ userError: false }));
        dispatch(setUserAnswers({ userAnswers: [...userAnswers, userInput] }));
        dispatch(setCurrentUserScore({ currentUserScore: currentUserScore + currentDifficulty * 6 }));

        const newMatrix = currentWords.map((word, index) => index === currentWords.indexOf(userInput) ? word.split("").map(() => "-").join("") : word);
        dispatch(setCurrentWords({ currentWords: newMatrix }));
        dispatch(setMatrix({ matrix: shuffleArray(newMatrix) }));

        dispatch(setUserInput({ userInput: "" }));

        if (userAnswers.length + 1 === currentDifficulty * 4) {
            endGame();
        }
    }

    const onFixWord = async (e) => {
        if (e.code === "Enter" || e.target.textContent === t('games.checkButton')) {
            if (currentWords.includes(userInput)) {
                onCorrectAnswer();
            } else {
                dispatch(setUserError({ userError: true }));
            }
        }
    }

    return (
        <>
            {view === "input" && <input onKeyDown={onFixWord} value={userInput} onChange={onInputChange} className={`w-full md:w-4/5 lg:w-2/3 p-1 ${gamesUserInput} ${transition}`} placeholder={t('games.inputWordPlaceholder')} maxLength={matrix.length} disabled={isLoading}></input>}
            {view === "button" && <button onClick={onFixWord} className={`min-w-52 h-12 ${transparentButton} ${transition}`} disabled={isLoading}>{t('games.checkButton')}</button>}
        </>
    )
}

export default UserAnswer;