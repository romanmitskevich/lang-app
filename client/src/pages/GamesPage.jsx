import GameCard from "../components/games/GameCard";
import { container, title2 } from "../utils/tailwind_classes.js";
import { gamesImages } from "../utils/constants.js";
import { useTranslation } from "react-i18next";

const GamesPage = () => {
    const { t } = useTranslation();
    const gamesTitles = t('games.cards.titles', { returnObjects: true });
    const gamesTexts = t('games.cards.texts', { returnObjects: true });

    return (
        <div className={`${container} mt-10 gap-12 mb-20`}>
            <h2 className={`${title2} text-black dark:text-blue-300`}>{t("games.title")}</h2>
            <div className="flex items-center justify-center flex-wrap gap-10">
                {gamesTitles.map((gameTitle, index) => {
                    return <GameCard key={gameTitle} title={gameTitle} text={gamesTexts[index]} image={gamesImages[index]} index={index} />;
                })}
            </div>
        </div >
    )
}

export default GamesPage;