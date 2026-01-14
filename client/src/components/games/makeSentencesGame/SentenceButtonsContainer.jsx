import uniqueId from "lodash/uniqueId";
import { useSelector } from "react-redux";
import { useCurrentWordsSelector, useLoadingGamesSelector, useUserAnswersSelector } from "../../../store/selectors/gamesSelector";
import Loader from "../../Loader";
import SentenceButton from "./SentenceButton";

const SentenceButtonsContainer = ({ title, index }) => {
    const isLoading = useSelector(useLoadingGamesSelector);
    const currentWords = useSelector(useCurrentWordsSelector);
    const userAnswers = useSelector(useUserAnswersSelector);

    const currentButtons = index === 1 ? currentWords : userAnswers;

    return (
        <div className="w-full lg:w-4/5 flex flex-wrap gap-4 text-2xl font-mono">
            {isLoading ? <Loader position={"w-full"} /> :
                currentButtons.map((word, i) => {
                    return <SentenceButton key={uniqueId("sentenceButton_")} word={word} title={title} index={index} buttonIndex={i} />
                })
            }
        </div>
    )
}

export default SentenceButtonsContainer;