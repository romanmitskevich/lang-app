import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useStartGameSelector } from "../../../store/selectors/gamesSelector";
import AddWordToVocabularyButton from "../../AddWordToVocabularyButton";
import CurrentWord from "./CurrentWord";

const WordToTranslateContainer = () => {
    const { t } = useTranslation();

    const startGame = useSelector(useStartGameSelector);

    const containerView = startGame ? "w-full max-w-[728px] min-h-16 flex flex-col md:flex-row items-center justify-between gap-5 text-gray-700 dark:text-white text-xl" : "hidden";

    return (
        <div className={containerView}>
            <p>{t('games.translateWord.wordToTranslate')}</p>
            <CurrentWord />
            <AddWordToVocabularyButton />
        </div>
    )
}

export default WordToTranslateContainer;