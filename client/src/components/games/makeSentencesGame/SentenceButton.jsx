import { useDispatch, useSelector } from "react-redux";
import { useCheckSentenceSelector, useCurrentWordsSelector, useUserAnswersSelector } from "../../../store/selectors/gamesSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import { transition, transparentButton } from "../../../utils/tailwind_classes";

const SentenceButton = ({ word, index, buttonIndex }) => {
    const dispatch = useDispatch();

    const currentWords = useSelector(useCurrentWordsSelector);
    const userAnswers = useSelector(useUserAnswersSelector);
    const checkSentence = useSelector(useCheckSentenceSelector);

    const { setCurrentWords, setUserAnswers } = gamesSlice.actions;

    const onWordClick = (e) => {
        dispatch(setCurrentWords({ currentWords: [...currentWords.filter((_, i) => i !== buttonIndex)] }));
        dispatch(setUserAnswers({ userAnswers: [...userAnswers, e.target.textContent] }));
    }

    const onWordResultClick = (e) => {
        dispatch(setUserAnswers({ userAnswers: [...userAnswers.filter((_, i) => i !== buttonIndex)] }));
        dispatch(setCurrentWords({ currentWords: [...currentWords, e.target.textContent] }));
    }

    return (
        <button onClick={index === 1 ? onWordClick : onWordResultClick} className={`p-2 ${transparentButton} ${transition}`} disabled={checkSentence}>{word}</button>
    )
}

export default SentenceButton;