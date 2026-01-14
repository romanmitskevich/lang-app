import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useCurrentUserScoreSelector, useGamesDifficultySelector, useUserAnswersSelector } from "../../store/selectors/gamesSelector";

const ResultScore = ({ game, coef }) => {
    const { t } = useTranslation();

    const currentUserScore = useSelector(useCurrentUserScoreSelector);
    const currentDifficulty = useSelector(useGamesDifficultySelector);
    const userAnswers = useSelector(useUserAnswersSelector);

    const correctAnswers = game === 2 ? currentUserScore : userAnswers.length;
    const userScore = game === 2 ? currentUserScore * currentDifficulty * 4 : currentUserScore;

    return (
        <div className="text-gray-700 dark:text-white text-xl font-mono">
            <p>{t("games.results.score.answers")} {correctAnswers} {t("games.results.score.from")} {currentDifficulty * coef}</p>
            <p>{t("games.results.score.totalPoints")} {userScore - ((currentDifficulty * coef - correctAnswers) * currentDifficulty * game * 2)}</p>
        </div>
    )
}

export default ResultScore;