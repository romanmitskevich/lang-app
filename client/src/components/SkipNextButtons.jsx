import { useSelector } from "react-redux";
import { useStartGameSelector } from "../store/selectors/gamesSelector";
import CheckSentenceButton from "./games/makeSentencesGame/CheckSentenceButton";
import UserTranslation from "./games/translateWordGame/UserTranslation";
import SkipTaskButton from "./SkipTaskButton";

const SkipNextButtons = ({ game }) => {
    const startGame = useSelector(useStartGameSelector);

    const buttonsContainerView = startGame ? "w-full md:w-2/3 lg:w-1/2 min-h-16 flex flex-col md:flex-row items-center justify-between gap-5" : "hidden";

    return (
        <div className={buttonsContainerView}>
            <SkipTaskButton game={game} />
            {game === 1 && <UserTranslation view={"button"} />}
            {game === 2 && <CheckSentenceButton />}
        </div>
    )
}

export default SkipNextButtons;