import WordToTranslateContainer from "./WordToTranslateContainer";
import WordSelection from "./WordSelection";
import UserTranslationContainer from "./UserTranslationContainer";
import SkipNextButtons from "../../SkipNextButtons";
import { useSelector } from "react-redux";
import { useCurrentGameModeSelector } from "../../../store/selectors/gamesSelector";

const FirstGameView = () => {
    const currentGameMode = useSelector(useCurrentGameModeSelector);

    return (
        <>
            <WordToTranslateContainer />
            {
                currentGameMode === "selection"
                    ? <WordSelection />
                    : <>
                        <UserTranslationContainer />
                        <SkipNextButtons game={1} />
                    </>
            }

        </>
    )
}

export default FirstGameView;