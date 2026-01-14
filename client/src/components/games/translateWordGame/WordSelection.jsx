import { useDispatch, useSelector } from "react-redux";
import { useCurrentIndexSelector, useCurrentTaskSelector, useCurrentUserScoreSelector, useGamesDifficultySelector, useGamesWordsSelector, useLoadingGamesSelector, useStartGameSelector, useUserAnswersSelector } from "../../../store/selectors/gamesSelector";
import { useSiteLangSelector, useUserEmailSelector } from "../../../store/selectors/authorizationSelector";
import { transition, transparentButton } from "../../../utils/tailwind_classes";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import { fetchSetScore } from "../../../store/thunks/authThunks/fetchSetScore";
import uniqueId from "lodash/uniqueId";

const WordSelection = () => {
    const dispatch = useDispatch();

    const siteLang = useSelector(useSiteLangSelector);
    const startGame = useSelector(useStartGameSelector);
    const words = useSelector(useGamesWordsSelector);
    const currentTask = useSelector(useCurrentTaskSelector) || [];
    const currentDifficulty = useSelector(useGamesDifficultySelector);
    const currentIndex = useSelector(useCurrentIndexSelector);
    const currentUserScore = useSelector(useCurrentUserScoreSelector);
    const userAnswers = useSelector(useUserAnswersSelector);
    const isLoading = useSelector(useLoadingGamesSelector);
    const userEmail = useSelector(useUserEmailSelector);

    const { setUserAnswers, setCurrentUserScore, setEndGameState, setCurrentTask, setCurrentIndex } = gamesSlice.actions;

    const updateScore = async () => {
        await dispatch(fetchSetScore({ score: currentUserScore + currentDifficulty * 2 - ((currentDifficulty * 5 - (userAnswers.length + 1)) * currentDifficulty * 2), email: userEmail }));
    }

    const endGame = () => {
        updateScore();
        dispatch(setEndGameState());
    }

    const onCorrectAnswer = (e) => {
        dispatch(setUserAnswers({ userAnswers: [...userAnswers, [e.target.textContent, 1]] }));
        dispatch(setCurrentUserScore({ currentUserScore: currentUserScore + currentDifficulty * 2 }));

        setNextWord();
    }

    const setNextWord = () => {
        dispatch(setCurrentTask({ currentTask: words[currentIndex + 1] }));
        dispatch(setCurrentIndex());
    }

    const onChooseWord = (e) => {
        if (e.target.textContent === words[currentIndex]?.[0]?.[siteLang]) {
            onCorrectAnswer(e);
        } else {
            dispatch(setCurrentUserScore({ currentUserScore: currentUserScore - currentDifficulty * 2 }));
            dispatch(setUserAnswers({ userAnswers: [...userAnswers, [e.target.textContent, 0]] }));
            setNextWord();
        }

        if (userAnswers.length + 1 === currentDifficulty * 5) {
            endGame();
        }
    }

    const selectionView = startGame ? "w-full max-w-[728px] flex flex-wrap items-center justify-center gap-5" : "hidden";

    return (
        <div className={selectionView}>
            {
                [...currentTask].sort(() => Math.random() - 0.5)?.map(word => {
                    return <button key={uniqueId("wordSelection_")} onClick={onChooseWord} className={`min-w-60 w-1/3 min-h-10 px-3 ${transparentButton} ${transition}`} disabled={isLoading}>{word?.[siteLang]}</button>
                })
            }
        </div>
    )
}

export default WordSelection;