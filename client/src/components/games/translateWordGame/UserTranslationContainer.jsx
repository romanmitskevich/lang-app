import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useStartGameSelector } from "../../../store/selectors/gamesSelector";
import UserTranslation from "./UserTranslation";

const UserTranslationContainer = () => {
    const { t } = useTranslation();

    const startGame = useSelector(useStartGameSelector);

    const userTranslationView = startGame ? "w-full max-w-[728px] min-h-14 flex flex-col md:flex-row items-center justify-between gap-5 text-gray-700 dark:text-white text-xl" : "hidden";

    return (
        <div className={userTranslationView}>
            <p className="min-w-40 text-center md:text-left">{t('games.inputTitle')}</p>
            <UserTranslation view={"input"} />
        </div>
    )
}

export default UserTranslationContainer;