import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useUserEmailSelector, useLearnLangSelector } from "../../../store/selectors/authorizationSelector";
import { useCurrentUserScoreSelector, useCurrentWordsSelector, useGamesDifficultySelector, useGamesWordsSelector, useUserAnswersSelector } from "../../../store/selectors/gamesSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import { fetchSetScore } from "../../../store/thunks/authThunks/fetchSetScore";

const FillwordButton = ({ content, index, matrix, indexes, setIndexes, view }) => {
    const dispatch = useDispatch();
    const learnLang = useSelector(useLearnLangSelector);

    const userEmail = useSelector(useUserEmailSelector);
    const words = useSelector(useGamesWordsSelector);
    const currentWords = useSelector(useCurrentWordsSelector);
    const currentUserScore = useSelector(useCurrentUserScoreSelector);
    const userAnswers = useSelector(useUserAnswersSelector);
    const currentDifficulty = useSelector(useGamesDifficultySelector);

    const { setCurrentWords, setUserAnswers, setCurrentUserScore, setEndGameState } = gamesSlice.actions;

    const [active, setActive] = useState(false);

    const learnLangWords = words.map(word => word?.[learnLang].toLowerCase());

    const checkClick = () => {
        const lastIndex = currentWords[currentWords.length - 1];
        const matrixWidth = Math.sqrt(matrix.length);

        return (
            currentWords.length === 0
            || index === lastIndex + matrixWidth
            || index === lastIndex + matrixWidth + 1
            || index === lastIndex + matrixWidth - 1
            || index === lastIndex - matrixWidth
            || index === lastIndex - matrixWidth + 1
            || index === lastIndex - matrixWidth - 1
            || index === lastIndex - 1
            || index === lastIndex + 1
            || index === lastIndex
        );
    }

    const updateScore = async () => {
        await dispatch(fetchSetScore({ score: currentUserScore + currentDifficulty * 8 - ((currentDifficulty * 7 - (userAnswers.length + 1)) * currentDifficulty * 8), email: userEmail }));
    }

    const endGame = () => {
        updateScore();
        dispatch(setEndGameState());
    }

    const onCorrectWord = () => {
        setIndexes([...indexes, ...currentWords, index]);
        dispatch(setUserAnswers({ userAnswers: [...userAnswers, 1] }));
        dispatch(setCurrentUserScore({ currentUserScore: currentUserScore + currentDifficulty * 8 }));
        dispatch(setCurrentWords({ currentWords: [] }));

        if (userAnswers.length + 1 === words.length) {
            endGame();
        }
    }

    const onClick = (e) => {
        setActive(prev => !prev);

        if (checkClick()) {
            dispatch(setCurrentWords({ currentWords: active ? [...currentWords.filter(i => i !== index)] : [...currentWords, index] }));
        } else {
            setIndexes([...indexes]);
            dispatch(setCurrentWords({ currentWords: [] }));
        }

        if (learnLangWords.includes([...currentWords, index].map(index => matrix[index]).join("").toLowerCase())) {
            onCorrectWord();
        }
    }

    const activeStyle = active ? "dark:text-black bg-blue-400 dark:bg-orange-200" : "dark:text-blue-300 bg-transparent dark:bg-transparent";
    const correctStyle = view ? "text-black/30 dark:text-blue-300/30 line-through" : "";

    return (
        <button onClick={onClick} className={`w-6 h-6 sm:w-8 sm:h-8 rounded text-center text-xl sm:text-2xl leading-6 sm:leading-8 text-black ${activeStyle} ${correctStyle}`}>{content}</button >
    )
}

export default FillwordButton;