import { useSelector } from "react-redux";
import { useStartGameSelector } from "../../../store/selectors/gamesSelector";
import SentenceButtonsContainer from "./SentenceButtonsContainer";
import SentenceText from "./SentenceText";

const SentenceContainer = ({ title, index }) => {
    const startGame = useSelector(useStartGameSelector);

    const getType = () => {
        if (index === 0 || index > 2) {
            return 1;
        } else {
            return 0;
        }
    }

    const sentenceMinHeight = getType() === 0 ? "min-h-72 sm:min-h-40 lg:min-h-28" : "min-h-44 sm:min-h-36 lg:min-h-24";
    const sentenceView = startGame ? `w-full ${sentenceMinHeight} flex flex-col lg:flex-row items-center gap-5 lg:gap-10 text-gray-700 dark:text-white` : "hidden";

    return (
        <div className={sentenceView}>
            <p className="w-full lg:w-1/5 text-center lg:text-left text-xl">{title}</p>
            {getType() === 0 ? <SentenceButtonsContainer title={title} index={index} /> : <SentenceText index={index} />}
        </div>
    )
}

export default SentenceContainer;