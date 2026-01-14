import { container } from "../utils/tailwind_classes.js";
import GameTitleAndRules from "../components/games/GameTitleAndRules";
import DifficultyButtons from "../components/games/difficulty/DifficultyButtons";
import GameScore from "../components/games/GameScore";
import StartFindWordGame from "../components/games/findWordsGame/StartFindWordGame";
import FindWordsMatrix from "../components/games/findWordsGame/FindWordsMatrix";
import CurrentGameScore from "../components/games/CurrentGameScore";
import GameResults from "../components/games/GameResults.jsx";
import UserInputContainer from "../components/games/findWordsGame/UserInputContainer";
import EndGame from "../components/games/EndGame.jsx";

const ThirdGamePage = () => {
    return (
        <div className={`${container} mt-10 gap-8 mb-20`}>
            <GameTitleAndRules game={3} />

            <DifficultyButtons />
            <GameScore game={3} coef={4} />

            <StartFindWordGame />

            <FindWordsMatrix />
            <UserInputContainer />

            <CurrentGameScore game={3} />

            <GameResults game={3} coef={4} />

            <EndGame game={3} coef={4} />
        </div >
    )
}

export default ThirdGamePage;