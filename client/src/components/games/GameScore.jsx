import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useGamesDifficultySelector } from "../../store/selectors/gamesSelector";

const GameScore = ({ game, coef }) => {
    const { t } = useTranslation();

    const currentDifficulty = useSelector(useGamesDifficultySelector);

    return (
        <div className="flex flex-wrap justify-center gap-5 sm:gap-10 text-gray-700 dark:text-white text-xl">
            <p className="min-w-72">{t('gameScore.correctAnswers')} {currentDifficulty * game * 2}</p>
            <p className="min-w-48 text-center">{t('gameScore.amount')} {currentDifficulty * coef}</p>
        </div>
    )
}

export default GameScore;