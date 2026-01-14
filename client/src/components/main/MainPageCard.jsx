import { ROUTHES } from "../../utils/constants.js";
import { blueButton, transition } from "../../utils/tailwind_classes.js";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const mainRouthes = [ROUTHES.VOCABULARY, ROUTHES.VOCABULARY, ROUTHES.GAMES, ROUTHES.RATING];

const MainPageCard = ({ title, content, index }) => {
    const { t } = useTranslation();

    const navigate = useNavigate();

    const onNavigate = () => {
        if (index === 1) {
            navigate(mainRouthes[index], { state: { personal: true } });
        } else {
            navigate(mainRouthes[index]);
        }
    }

    return (
        <div className="flex flex-col items-center justify-between gap-2 w-64 p-4 border-2 border-gray-700 dark:border-blue-300 rounded-2xl bg-gray-200 dark:bg-indigo-900/20">
            <h3 className="min-h-20 text-center text-3xl align-center text-gray-700 dark:text-orange-200">{title}</h3>
            <p className="min-h-44 text-lg text-gray-500 dark:text-blue-300">{content}</p>
            <p className="text-base text-center text-gray-600 dark:text-gray-400">{index === 0 ? t(`main.functionality.cards.free`) : t("main.functionality.cards.authorization")}</p>
            <button onClick={onNavigate} className={`w-40 h-10 ${blueButton} dark:hover:text-blue-300 ${transition}`}>{t(`main.functionality.cards.follow`)}</button>
        </div>
    )
}

export default MainPageCard;