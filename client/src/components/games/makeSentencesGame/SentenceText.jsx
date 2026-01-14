import { useSelector } from "react-redux";
import { useLearnLangSelector } from "../../../store/selectors/authorizationSelector";
import { useCheckSentenceSelector, useCurrentIndexSelector, useCurrentTaskSelector, useGamesSentencesSelector, useLoadingGamesSelector, useUserAnswersSelector, useUserErrorSelector } from "../../../store/selectors/gamesSelector";
import Loader from "../../Loader";

const SentenceText = ({ index }) => {
    const learnLang = useSelector(useLearnLangSelector);
    const isLoading = useSelector(useLoadingGamesSelector);
    const currentTask = useSelector(useCurrentTaskSelector);
    const checkSentence = useSelector(useCheckSentenceSelector);
    const userError = useSelector(useUserErrorSelector);
    const userAnswers = useSelector(useUserAnswersSelector);
    const sentences = useSelector(useGamesSentencesSelector);
    const currentIndex = useSelector(useCurrentIndexSelector);

    const contentStyle = "w-full lg:w-4/5 text-2xl font-mono";
    const textStyle = userError ? `${contentStyle} text-red-500` : `${contentStyle} text-green-500`;

    return (
        <>
            {index === 0 && <div className={`${contentStyle}`}>{isLoading ? <Loader position={"w-full"} /> : currentTask}</div>}
            {index === 3 && checkSentence && <p className={textStyle}>{userAnswers.join(" ")}</p>}
            {index === 4 && checkSentence && <p className={`${contentStyle}`}>{sentences[currentIndex]?.[learnLang]}</p>}
        </>
    )
}

export default SentenceText;
