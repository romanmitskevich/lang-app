import uniqueId from "lodash/uniqueId";
import { useSelector } from "react-redux";
import { useLearnLangSelector, useSiteLangSelector } from "../../../store/selectors/authorizationSelector";
import { useGamesWordsSelector, useUserAnswersSelector } from "../../../store/selectors/gamesSelector";

const FirstGameResults = () => {
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);
    const words = useSelector(useGamesWordsSelector);
    const userAnswers = useSelector(useUserAnswersSelector);

    return (
        <div className="w-full flex items-center justify-center gap-16 text-gray-700 dark:text-white text-xl">
            <div className="max-w-1/2 flex flex-col gap-4">
                {
                    words?.map((word) => {
                        return (
                            <div key={uniqueId("wordResult_")} className="flex flex-col gap-1 h-16">
                                <p>{word?.[learnLang] || word?.[0]?.[learnLang]}</p>
                                <p>{word?.[siteLang] || word?.[0]?.[siteLang]}</p>
                            </div>
                        )
                    })
                }
            </div>
            <div className="max-w-1/2 flex flex-col gap-4 overflow-hidden">
                {
                    userAnswers?.map((word) => {
                        return <p key={uniqueId("userResult_")} className={word[1] === 1 ? "h-16 text-green-500 leading-[64px]" : "h-16 text-red-500 leading-[64px]"}>{word[0]}</p>;
                    })
                }
            </div>
        </div >
    )
}

export default FirstGameResults;