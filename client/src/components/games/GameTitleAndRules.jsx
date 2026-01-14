import { title2 } from "../../utils/tailwind_classes";
import uniqueId from "lodash/uniqueId";
import { useTranslation } from "react-i18next";

const GameTitleAndRules = ({ game }) => {
    const { t } = useTranslation();
    const gamesTitles = t('games.cards.titles', { returnObjects: true });
    const gamesRules = t('games.rules.rulesList', { returnObjects: true });

    return (
        <div className="flex flex-col items-center gap-8">
            <h2 className={`${title2} text-center text-black dark:text-blue-300`}>{t("games.gameTitle", { game: gamesTitles[game - 1] })}</h2>
            <div className="text-gray-700 dark:text-white text-xl px-6">
                <ul className="list-disc">{t("games.rules.title")}
                    {
                        gamesRules[game - 1].map(rule => {
                            return <li key={uniqueId("rule_")} className="mb-3">{rule}</li>
                        })
                    }
                </ul>
            </div>
        </div>
    )
}

export default GameTitleAndRules;