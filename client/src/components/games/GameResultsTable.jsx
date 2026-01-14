import { useSelector } from "react-redux";
import { useLearnLangSelector, useSiteLangSelector } from "../../store/selectors/authorizationSelector";
import { useGamesWordsSelector } from "../../store/selectors/gamesSelector";
import AddWordToVocabularyButton from "../AddWordToVocabularyButton.jsx";

const GameResultsTable = () => {
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);
    const words = useSelector(useGamesWordsSelector);

    return (
        <div className="w-full flex flex-col items-center justify-around gap-3 text-gray-700 dark:text-white text-base md:text-xl">
            {
                words?.map((word, index) => {
                    return (
                        <div key={word?.[learnLang]} className="max-w-96 w-full flex items-center justify-between">
                            <div>
                                <p className="md:min-h-10 leading-loose">{word?.[learnLang]}</p>
                                <p className="md:min-h-10 leading-loose">{word?.[siteLang]}</p>
                            </div>
                            <AddWordToVocabularyButton index={index} />
                        </div>
                    )
                })
            }
        </div>
    )
}

export default GameResultsTable;