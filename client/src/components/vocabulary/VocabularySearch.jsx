import ClearFilters from "./ClearFilters";
import SearchInput from "./SearchInput";
import React from "react";
import { useTranslation } from "react-i18next";

const VocabularySearch = () => {
    const { t } = useTranslation();

    return (
        <div className="w-full flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-5 lg:gap-9">
            <p className="min-w-72 text-3xl font-medium font-mono text-gray-600 dark:text-blue-300">{t("vocabulary.search.title")}</p>
            <SearchInput />
            <ClearFilters />
        </div>
    )
}

export default React.memo(VocabularySearch);