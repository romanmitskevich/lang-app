import { container } from "../utils/tailwind_classes.js";
import GameTitleAndRules from "../components/games/GameTitleAndRules";
import DifficultyButtons from "../components/games/difficulty/DifficultyButtons";
import GameScore from "../components/games/GameScore";
import StartFillwordGame from "../components/games/fillwordGame/StartFillwordGame";
import Fillword from "../components/games/fillwordGame/Fillword";
import CurrentGameScore from "../components/games/CurrentGameScore";
import EndGame from "../components/games/EndGame";
import GameResults from "../components/games/GameResults.jsx";

const FourthGamePage = () => {
    return (
        <div className={`${container} mt-10 gap-8 mb-20`}>
            <GameTitleAndRules game={4} />

            <DifficultyButtons />
            <GameScore game={4} coef={7} />

            <StartFillwordGame />

            <Fillword />
            <CurrentGameScore game={4} />

            <EndGame game={4} coef={7} />

            <GameResults game={4} coef={7} />
        </div >
    )
}

export default FourthGamePage;