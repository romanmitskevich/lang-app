import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useStartGameSelector } from "../store/selectors/gamesSelector";

const NonActivatedMessage = () => {
    const { t } = useTranslation();

    const startGame = useSelector(useStartGameSelector);

    const messageView = startGame ? "hidden" : "text-center text-2xl text-gray-800 text-orange-200 font-mono";

    return (
        <p className={messageView}>{t("games.nonActiveMessage")}</p>
    )
}

export default NonActivatedMessage;