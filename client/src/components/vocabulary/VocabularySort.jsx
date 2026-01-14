import DifficultySelect from "./DifficultySelect.jsx";
import WordClassSelect from "./WordClassSelect.jsx";
import AlphabetSort from "./AlphabetSort.jsx";
import PersonalVocabularyButton from "./PersonalVocabularyButton.jsx";
import { useTranslation } from "react-i18next";

const VocabularySort = () => {
    const { t } = useTranslation();

    return (
        <div className="w-full flex flex-wrap flex-col lg:flex-row items-center gap-5 lg:gap-9">
            <p className="text-3xl font-medium font-mono text-gray-600 dark:text-blue-300">{t("vocabulary.sort.sortTitle")}</p>
            <AlphabetSort />
            <DifficultySelect />
            <WordClassSelect />
            <PersonalVocabularyButton />
        </div>
    )
}

export default VocabularySort;