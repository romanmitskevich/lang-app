import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useUserEmailSelector } from "../../store/selectors/authorizationSelector";
import { useCurrentUserScoreSelector, useGamesDifficultySelector, useLoadingGamesSelector, useStartGameSelector, useUserAnswersSelector } from "../../store/selectors/gamesSelector";
import { gamesSlice } from "../../store/slices/gamesSlice";
import { fetchSetScore } from "../../store/thunks/authThunks/fetchSetScore";
import { orangeButton, transition } from "../../utils/tailwind_classes";
import UserAnswer from "./findWordsGame/UserAnswer";

const EndGame = ({ game, coef }) => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const startGame = useSelector(useStartGameSelector);
    const currentDifficulty = useSelector(useGamesDifficultySelector);
    const currentUserScore = useSelector(useCurrentUserScoreSelector);
    const userAnswers = useSelector(useUserAnswersSelector);
    const isLoading = useSelector(useLoadingGamesSelector);
    const userEmail = useSelector(useUserEmailSelector);

    const { setEndGameState } = gamesSlice.actions;

    const onEndGame = () => {
        updateScore();
        dispatch(setEndGameState());
    }

    const updateScore = async () => {
        await dispatch(fetchSetScore({ score: currentUserScore - ((currentDifficulty * coef - userAnswers.length) * currentDifficulty * game * 2), email: userEmail }));
    }

    const endGameButtonView = startGame ? "flex flex-col md:flex-row items-center gap-x-40 gap-y-5" : "hidden";

    return (
        <div className={endGameButtonView}>
            {game === 3 && <UserAnswer view={"button"} />}

            <button onClick={onEndGame} className={`min-w-52 h-12 ${orangeButton} ${transition}`} disabled={isLoading}>{t("games.endGame")}</button>
        </div>
    )
}

export default EndGame;