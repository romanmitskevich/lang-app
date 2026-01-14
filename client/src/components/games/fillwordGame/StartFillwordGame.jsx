import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import wordsearch from "wordsearch-generator";
import { useUserActivatedSelector, useUserBannedSelector, useLearnLangSelector } from "../../../store/selectors/authorizationSelector";
import { useEndGameSelector, useGamesDifficultySelector, useLoadingGamesSelector, useStartGameSelector } from "../../../store/selectors/gamesSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import { fetchGetWords } from "../../../store/thunks/gamesThunks/fetchGetWords";
import { orangeButton, transition, transparentButton } from "../../../utils/tailwind_classes";
import BannedUserMessage from "../../BannedUserMessage";
import Loader from "../../Loader";
import NonActivatedMessage from "../../NonActivatedMessage";
import { getMaxWordLength } from "../../../helpers/get-max-word-length";
import { alphabets } from "../../../utils/constants";
import toast from 'react-hot-toast';

const hideWords = (grid, language) => {
    const currentAlphabet = alphabets[language];

    const newGrid = grid.map(row => {
        return row.map(letter => {
            if (letter === 0) {
                const randomLetterIndex = wordsearch.getRandomIntInclusive(0, currentAlphabet.length - 1);
                return currentAlphabet[randomLetterIndex];
            } else {
                return letter;
            }
        })
    });

    return newGrid;
}

const StartFillwordGame = () => {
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

    const { setStartGame, setEndGameFalse, setMatrix } = gamesSlice.actions;

    const maxIteration = 10;
    let currentIteration = 0;

    const notify = () => {
        toast.error(t(`toasts.fillwordLoadError`), {
            duration: 5000,
            position: "bottom-right",
            style: {
                fontSize: "16px"
            }
        });
    }

    const onStart = async (e) => {
        const maxWordLength = getMaxWordLength() - 2;

        try {
            currentIteration++;
            const response = await dispatch(fetchGetWords({ difficulty: currentDifficulty, size: currentDifficulty * 7, maxLength: maxWordLength }));
            const currentMaxWordLength = Math.max(...response?.payload?.words?.map(word => word?.[learnLang].length));

            let puzzleGrid = wordsearch.createPuzzle(currentMaxWordLength + 2, currentMaxWordLength + 2, learnLang, response?.payload?.words?.map(word => word?.[learnLang].toLowerCase()));
            puzzleGrid = hideWords(puzzleGrid, learnLang);
            const matrix = wordsearch.printGrid(puzzleGrid).join(" ").split(" ");

            dispatch(setEndGameFalse());
            dispatch(setStartGame());
            dispatch(setMatrix({ matrix: matrix }));
        } catch {
            if (currentIteration === maxIteration) {
                notify();
                return false;
            } else {
                onStart();
            }
        }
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

export default StartFillwordGame;