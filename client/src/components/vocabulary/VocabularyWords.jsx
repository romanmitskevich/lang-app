import Word from "../Word";
import Pagination from "./Pagination";
import WordsList from "./WordsList";
import React from "react";
import { useTranslation } from "react-i18next";

const VocabularyWords = () => {
    const { t } = useTranslation();

    return (
        <div className="relative w-full lg:w-3/4 xl:w-4/5 min-h-screen max-h-screen flex flex-col items-center justify-between gap-5 p-5 border-2 border-gray-600 dark:border-blue-200/50 rounded-xl">
            <div className="w-full flex flex-col items-center justify-between overflow-scroll xl:overflow-auto">
                <div className="w-full border-b-2 border-b-gray-600 dark:border-b-blue-200/50">
                    <Word word={t("vocabulary.wordHeader", { returnObjects: true })} />
                </div>
                <WordsList />
            </div>

            <Pagination />
        </div>
    )
}

export default React.memo(VocabularyWords);