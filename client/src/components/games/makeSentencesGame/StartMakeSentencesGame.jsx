import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useUserActivatedSelector, useUserBannedSelector, useLearnLangSelector, useSiteLangSelector } from "../../../store/selectors/authorizationSelector";
import { useEndGameSelector, useGamesDifficultySelector, useLoadingGamesSelector, useStartGameSelector } from "../../../store/selectors/gamesSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import { fetchGetSentences } from "../../../store/thunks/gamesThunks/fetchGetSentences";
import { orangeButton, transition, transparentButton } from "../../../utils/tailwind_classes";
import BannedUserMessage from "../../BannedUserMessage";
import Loader from "../../Loader";
import NonActivatedMessage from "../../NonActivatedMessage";

const StartMakeSentencesGame = () => {
    const { t } = useTranslation();
    const startGameButtonText = t('games.startGame', { returnObjects: true });

    const dispatch = useDispatch();
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);
    const bannedUser = useSelector(useUserBannedSelector);
    const isActivated = useSelector(useUserActivatedSelector);

    const isLoading = useSelector(useLoadingGamesSelector);
    const startGame = useSelector(useStartGameSelector);
    const endGame = useSelector(useEndGameSelector);
    const currentDifficulty = useSelector(useGamesDifficultySelector);

    const { setStartGame, setEndGameFalse, setCurrentTask, setCurrentWords } = gamesSlice.actions;

    const onStart = async () => {
        const response = await dispatch(fetchGetSentences({ difficulty: currentDifficulty, size: currentDifficulty * 5 }));

        dispatch(setEndGameFalse());
        dispatch(setStartGame());
        dispatch(setCurrentTask({ currentTask: response?.payload?.sentences[0]?.[siteLang] }));
        dispatch(setCurrentWords({ currentWords: response?.payload?.sentences[0]?.[learnLang].split(" ").sort(() => Math.random() - 0.5) }));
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

export default StartMakeSentencesGame;