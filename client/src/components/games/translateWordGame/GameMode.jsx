import { useTranslation } from "react-i18next";
import { blueButton, orangeButton, transition } from "../../../utils/tailwind_classes";
import { useDispatch, useSelector } from "react-redux";
import { useCurrentGameModeSelector, useLoadingGamesSelector, useStartGameSelector } from "../../../store/selectors/gamesSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";

const GameMode = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const startGame = useSelector(useStartGameSelector);
    const isLoading = useSelector(useLoadingGamesSelector);
    const currentGameMode = useSelector(useCurrentGameModeSelector);

    const { setCurrentGameMode } = gamesSlice.actions;

    const onChangeGameMode = (e) => {
        dispatch(setCurrentGameMode({ currentGameMode: e.target.value }));
    }

    const gameModeView = startGame ? "hidden" : "flex items-center justify-center flex-wrap gap-5";
    const activeInputButton = currentGameMode === "input" ? orangeButton : `${blueButton} dark:hover:text-blue-300`;
    const activeSelectionButton = currentGameMode === "selection" ? orangeButton : `${blueButton} dark:hover:text-blue-300`;

    return (
        <div className={gameModeView}>
            <button value="input" onClick={onChangeGameMode} className={`min-w-40 h-10 px-3 ${activeInputButton} ${transition}`} disabled={isLoading}>{t('games.translateWord.inputMode')}</button>
            <button value="selection" onClick={onChangeGameMode} className={`min-w-40 h-10 px-3 ${activeSelectionButton} ${transition}`} disabled={isLoading}>{t('games.translateWord.selectionMode')}</button>
        </div>
    )
}

export default GameMode;