import { useDispatch, useSelector } from "react-redux";
import { authorizationSlice } from "../../store/slices/authorizationSlice";
import { languages } from "../../utils/constants";
import LanguageButton from "./LanguageButton";
import { useTranslation } from "react-i18next";
import { useIsAuthorizedSelector, useUserEmailSelector } from "../../store/selectors/authorizationSelector";
import { fetchSetLearnLang } from "../../store/thunks/languageThunks/fetchSetLearnLang";
import toast from 'react-hot-toast';

const LearnLanguage = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const isAuthorized = useSelector(useIsAuthorizedSelector);
    const userEmail = useSelector(useUserEmailSelector);

    const { setLearnLang } = authorizationSlice.actions;

    const notify = () => {
        toast.dismiss();
        toast.success(t(`toasts.learnLanguage`), {
            duration: 5000,
            position: "bottom-right",
            style: {
                fontSize: "18px"
            }
        });
    }

    const onLearnLanguage = async (e, language) => {
        dispatch(setLearnLang({ learnLang: language }));
        localStorage.setItem("learnLang", language);

        notify();
        if (isAuthorized && userEmail) {
            await dispatch(fetchSetLearnLang({ email: userEmail, learnLang: language }));
        }
    }

    const onCurrentLanguage = (e) => {
        e.preventDefault();
        e.stopPropagation();
    }

    const [currentLanguage] = languages.filter(lang => lang[2] === localStorage.getItem("learnLang"));
    const availableLanguages = languages.filter(lang => lang[2] !== localStorage.getItem("learnLang"));

    return (
        <div className="flex flex-col gap-6 text-2xl text-gray-700 dark:text-white self-start">
            <div className="flex items-center gap-6">
                <p>{t(`profile.currentLanguageTitle`)}:</p>
                <LanguageButton lang={currentLanguage} onLanguage={onCurrentLanguage} active={localStorage.getItem("learnLang")} />
            </div>

            <div className={`w-80 lg:w-full flex flex-wrap items-center gap-6`}>
                <p>{t(`profile.languageTitle`)}:</p>
                {
                    availableLanguages.map(lang => {
                        return <LanguageButton key={lang[1]} lang={lang} onLanguage={onLearnLanguage} />
                    })
                }
            </div>
        </div>
    )
}

export default LearnLanguage;