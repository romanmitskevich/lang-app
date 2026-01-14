import { transition } from "../../utils/tailwind_classes";

const LanguageButton = ({ lang, onLanguage, active }) => {
    const activeButton = active === lang[2] ? "text-blue-700 dark:text-orange-300 pointer-events-none" : "";

    return (
        <button onClick={(e) => onLanguage(e, lang[2])} className={`flex items-center gap-4 ${activeButton} hover:text-blue-600 dark:hover:text-blue-400`}>
            <div className={`${lang[0]} bg-cover bg-no-repeat bg-center w-8 h-8`}></div>
            <p className={`min-w-24 text-left text-xl font-mono ${transition}`}>{lang[1]}</p>
        </button>
    )
}

export default LanguageButton;