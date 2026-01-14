import { useSelector } from "react-redux";
import { useGamesDifficultySelector, useLoadingGamesSelector } from "../store/selectors/gamesSelector";
import { useCurrentTopicSelector } from "../store/selectors/vocabularySelectors";
import { transparentButton, transition, orangeButton, blueButton, activeTransparentButton } from "../utils/tailwind_classes";

const TransparentButton = ({ onClick, value, content, view, disabledButton }) => {
    const isLoading = useSelector(useLoadingGamesSelector);
    const currentDifficulty = useSelector(useGamesDifficultySelector);
    const currentTopic = useSelector(useCurrentTopicSelector);

    const getStyle = () => {
        if (view === "topic") {
            return `w-full px-3 py-1 ${getActiveStyle(value)} ${transition}`;
        } else if (view === "difficulty") {
            return `w-40 h-10 ${getActiveStyle(value)} ${transition}`;
        }
    }

    const getActiveStyle = (value) => {
        if (view === "topic") {
            return value === currentTopic ? activeTransparentButton : transparentButton;
        } else if (view === "difficulty") {
            return value === currentDifficulty ? orangeButton : `${blueButton} dark:hover:text-blue-300`;
        }
    }

    return (
        <button onClick={onClick} value={value} className={getStyle()} disabled={isLoading || disabledButton}>{content}</button>
    )
}

export default TransparentButton;