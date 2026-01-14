import { container } from "../utils/tailwind_classes.js";
import GameTitleAndRules from "../components/games/GameTitleAndRules";
import DifficultyButtons from "../components/games/difficulty/DifficultyButtons";
import GameScore from "../components/games/GameScore";
import StartMakeSentencesGame from "../components/games/makeSentencesGame/StartMakeSentencesGame";
import SentenceContainer from "../components/games/makeSentencesGame/SentenceContainer";
import SkipNextButtons from "../components/SkipNextButtons";
import GameResults from "../components/games/GameResults.jsx";
import { useTranslation } from "react-i18next";

const SecondGamePage = () => {
    const { t } = useTranslation();
    const gameSentencesTitles = t('games.makeSentence.sentencesTitles', { returnObjects: true });

    return (
        <div className={`${container} mt-10 gap-8 mb-20`}>
            <GameTitleAndRules game={2} />

            <DifficultyButtons />
            <GameScore game={2} coef={5} />

            <StartMakeSentencesGame />

            {
                gameSentencesTitles.map((title, index) => {
                    return <SentenceContainer key={title} title={title} index={index} />
                })
            }

            <SkipNextButtons game={2} />

            <GameResults game={2} coef={5} />
        </div >
    )
}

export default SecondGamePage;