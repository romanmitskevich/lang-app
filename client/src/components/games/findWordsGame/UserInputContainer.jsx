import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useStartGameSelector } from "../../../store/selectors/gamesSelector";
import UserAnswer from "./UserAnswer";

const UserInputContainer = () => {
    const { t } = useTranslation();

    const startGame = useSelector(useStartGameSelector);

    const userInputView = startGame ? "w-full lg:w-3/5 min-h-14 flex flex-col xl:flex-row items-center justify-between gap-5 text-gray-700 dark:text-white text-2xl" : "hidden";

    return (
        <div className={userInputView}>
            <p>{t("games.inputTitle")}</p>
            <UserAnswer view={"input"} />
        </div>
    )
}

export default UserInputContainer;