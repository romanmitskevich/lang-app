import { container } from "../utils/tailwind_classes";
import GameTitleAndRules from "../components/games/GameTitleAndRules";
import DifficultyButtons from "../components/games/difficulty/DifficultyButtons";
import GameScore from "../components/games/GameScore";
import GameMode from "../components/games/translateWordGame/GameMode";
import StartTranslateWordGame from "../components/games/translateWordGame/StartTranslateWordGame";
import FirstGameView from "../components/games/translateWordGame/FirstGameView";
import GameResults from "../components/games/GameResults";

const FirstGamePage = () => {
    return (
        <div className={`${container} mt-10 gap-12 mb-20`}>
            <GameTitleAndRules game={1} />

            <DifficultyButtons />
            <GameScore game={1} coef={5} />

            <GameMode />
            <StartTranslateWordGame />

            <FirstGameView />

            <GameResults game={1} coef={5} />
        </div >
    )
}

export default FirstGamePage;