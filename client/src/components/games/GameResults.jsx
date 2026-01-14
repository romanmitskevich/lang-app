import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEndGameSelector } from "../../store/selectors/gamesSelector";
import { ROUTHES } from "../../utils/constants";
import { orangeButton, transition } from "../../utils/tailwind_classes";
import FirstGameResults from "./translateWordGame/FirstGameResults";
import GameResultsTable from "./GameResultsTable";
import ResultScore from "./ResultScore";
import { useTranslation } from "react-i18next";

const GameResults = ({ game, coef }) => {
    const { t } = useTranslation();

    const navigate = useNavigate();

    const endGame = useSelector(useEndGameSelector);

    const onGames = () => {
        navigate(ROUTHES.GAMES);
    }

    const gameResultsView = endGame ? "w-full lg:w-1/2 flex flex-col items-center justify-center gap-8" : "hidden";
    const titleView = game === 2 ? "hidden" : "text-2xl text-gray-800 dark:text-orange-200";

    return (
        <div className={gameResultsView}>
            <h3 className="text-gray-800 dark:text-blue-300 text-4xl font-mono">{t("games.results.title")}</h3>
            <ResultScore game={game} coef={coef} />
            <p className={titleView}>{t("games.results.allWords")}</p>
            {(game === 3 || game === 4) && <GameResultsTable />}
            {game === 1 && <FirstGameResults />}
            <button onClick={onGames} className={`max-w-80 w-11/12 lg:w-1/2 min-h-12 p-1 ${orangeButton} ${transition}`}>{t("games.results.gamesPage")}</button>
        </div>
    )
}

export default GameResults;