import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom"
import { ROUTHES } from "../../utils/constants";
import { blueButton, transition } from "../../utils/tailwind_classes.js";

const gamesRouthes = [ROUTHES.FIRST_GAME, ROUTHES.SECOND_GAME, ROUTHES.THIRD_GAME, ROUTHES.FOURTH_GAME];

const GameCard = ({ title, text, image, index }) => {
    const { t } = useTranslation();

    const navigate = useNavigate();

    const onClickGame = () => {
        navigate(gamesRouthes[index]);
    }

    return (
        <div className="flex flex-col items-center justify-center p-6 w-72 gap-6 bg-orange-50 border-2 rounded-3xl border-gray-700 dark:border-blue-700">
            <div className={`${image} bg-cover bg-no-repeat bg-center w-24 h-24`}></div>
            <h3 className="text-xl font-mono font-medium">{title}</h3>
            <p className="min-h-12">{text}</p>
            <button onClick={onClickGame} className={`w-40 h-10 ${blueButton} dark:hover:text-black ${transition}`}>{t('games.cards.play')}</button>
        </div >
    )
}

export default GameCard;