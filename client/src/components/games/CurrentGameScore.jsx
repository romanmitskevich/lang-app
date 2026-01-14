import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useCurrentUserScoreSelector, useStartGameSelector, useUserAnswersSelector, useUserErrorSelector } from "../../store/selectors/gamesSelector";

const CurrentGameScore = ({ game }) => {
    const { t } = useTranslation();

    const startGame = useSelector(useStartGameSelector);
    const currentUserScore = useSelector(useCurrentUserScoreSelector);
    const userAnswers = useSelector(useUserAnswersSelector);
    const userError = useSelector(useUserErrorSelector);

    const gameScoreView = startGame ? `${game === 3 ? "w-full lg:w-3/5 min-h-56" : ""} flex flex-col justify-end gap-5` : "hidden";
    const gameError = userError && game === 3 ? "text-2xl text-red-500 self-center" : "hidden";
    const gameResultsView = game === 3 ? "w-full lg:w-4/5 min-h-24 text-left text-gray-700 dark:text-white text-2xl" : "hidden";

    return (
        <div className={gameScoreView}>
            <p className={gameError}>{t("currentGameScore.error")}</p>
            <p className={gameResultsView}>{t("currentGameScore.userResults")} {userAnswers.join(", ")}</p>
            <p className="text-gray-700 dark:text-white text-2xl">{t("currentGameScore.currentScore")} {currentUserScore}</p>
        </div>
    )
}

export default CurrentGameScore;