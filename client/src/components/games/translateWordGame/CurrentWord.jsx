import { useSelector } from "react-redux";
import { useCurrentGameModeSelector, useCurrentTaskSelector, useLoadingGamesSelector } from "../../../store/selectors/gamesSelector";
import Loader from "../../Loader";
import { useLearnLangSelector } from "../../../store/selectors/authorizationSelector";

const CurrentWord = () => {
    const isLoading = useSelector(useLoadingGamesSelector);
    const currentTask = useSelector(useCurrentTaskSelector);
    const currentGameMode = useSelector(useCurrentGameModeSelector);
    const learnLang = useSelector(useLearnLangSelector);

    const currentWord = currentGameMode === "selection" ? currentTask[0]?.[learnLang] : currentTask;

    return (
        <div className="text-3xl font-mono text-center text-black dark:text-white">{isLoading ? <Loader position={"w-full"} /> : currentWord}</div>
    )
}

export default CurrentWord;