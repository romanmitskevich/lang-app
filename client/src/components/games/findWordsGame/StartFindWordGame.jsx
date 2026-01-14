import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { shuffleArray } from "../../../helpers/shuffle-array";
import { useUserActivatedSelector, useUserBannedSelector, useLearnLangSelector } from "../../../store/selectors/authorizationSelector";
import { useEndGameSelector, useGamesDifficultySelector, useLoadingGamesSelector, useStartGameSelector } from "../../../store/selectors/gamesSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import { fetchGetWords } from "../../../store/thunks/gamesThunks/fetchGetWords";
import { orangeButton, transition, transparentButton } from "../../../utils/tailwind_classes";
import BannedUserMessage from "../../BannedUserMessage";
import Loader from "../../Loader";
import NonActivatedMessage from "../../NonActivatedMessage";

const StartFindWordGame = () => {
    const { t } = useTranslation();
    const startGameButtonText = t('games.startGame', { returnObjects: true });

    const dispatch = useDispatch();
    const learnLang = useSelector(useLearnLangSelector);
    const bannedUser = useSelector(useUserBannedSelector);
    const isActivated = useSelector(useUserActivatedSelector);

    const isLoading = useSelector(useLoadingGamesSelector);
    const startGame = useSelector(useStartGameSelector);
    const endGame = useSelector(useEndGameSelector);
    const currentDifficulty = useSelector(useGamesDifficultySelector);

    const { setStartGame, setEndGameFalse, setMatrix, setCurrentWords } = gamesSlice.actions;

    const onStart = async () => {
        const response = await dispatch(fetchGetWords({ difficulty: currentDifficulty, size: currentDifficulty * 4 }));
        const wordsFromDB = response?.payload?.words?.map(word => word?.[learnLang]);
        const matrix = shuffleArray(wordsFromDB);

        dispatch(setEndGameFalse());
        dispatch(setStartGame());
        dispatch(setMatrix({ matrix: matrix }));
        dispatch(setCurrentWords({ currentWords: wordsFromDB }));
    }

    const startContent = !startGame && !endGame ? startGameButtonText[0] : startGameButtonText[1];

    const startStyle = () => {
        if (startGame) {
            return "hidden";
        } else if (endGame) {
            return `w-72 h-14 ${transparentButton} ${transition}`;
        } else {
            return `w-72 h-14 ${orangeButton} ${transition}`;
        }
    }

    return (
        isLoading ? <Loader position={"w-full"} /> :
            <>
                <button onClick={onStart} className={startStyle()} disabled={bannedUser}>{startContent}</button>
                {!isActivated && <NonActivatedMessage />}
                {bannedUser && <BannedUserMessage />}
            </>
    )
}

export default StartFindWordGame;