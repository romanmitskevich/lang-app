import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useStartGameSelector } from "../../../store/selectors/gamesSelector";
import DifficultyButtonsContainer from "./DifficultyButtonsContainer";

const DifficultyButtons = () => {
    const { t } = useTranslation();

    const startGame = useSelector(useStartGameSelector);

    const difficultyButtonsView = startGame ? "hidden" : "flex flex-col items-center gap-8";

    return (
        <div className={difficultyButtonsView}>
            <h3 className="text-gray-800 dark:text-blue-200 text-3xl font-mono">{t("games.difficultyButtons.title")}</h3>
            <DifficultyButtonsContainer />
        </div>
    )
}

export default DifficultyButtons;