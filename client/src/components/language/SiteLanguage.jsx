import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { authorizationSlice } from "../../store/slices/authorizationSlice";
import { useState } from "react";
import { languages } from "../../utils/constants";
import LanguageButton from "./LanguageButton";
import { fetchSetSiteLang } from "../../store/thunks/languageThunks/fetchSetSiteLang";
import { useIsAuthorizedSelector, useSiteLangSelector, useUserEmailSelector } from "../../store/selectors/authorizationSelector";
import toast from 'react-hot-toast';

const SiteLanguage = () => {
    const { t, i18n } = useTranslation();

    const dispatch = useDispatch();

    const isAuthorized = useSelector(useIsAuthorizedSelector);
    const userEmail = useSelector(useUserEmailSelector);
    const siteLang = useSelector(useSiteLangSelector);
    const [open, setOpen] = useState(false);

    const { setSiteLang } = authorizationSlice.actions;

    const onClick = () => {
        setOpen(!open);
    }

    const notify = () => {
        toast.dismiss();
        toast.success(t(`toasts.siteLanguage`), {
            duration: 5000,
            position: "bottom-right",
            style: {
                fontSize: "18px"
            }
        });
    }

    const onSiteLanguage = async (e, language) => {
        i18n.changeLanguage(language);
        dispatch(setSiteLang({ siteLang: language }));
        localStorage.setItem("siteLang", language);
        setOpen(false);

        notify();
        if (isAuthorized && userEmail) {
            await dispatch(fetchSetSiteLang({ email: userEmail, siteLang: language }));
        }
    }

    const popupView = open ? "absolute top-12 max-[450px]:-right-24 -right-10 z-20 max-[530px]:w-60 w-[348px] p-5 flex flex-wrap max-[530px]:flex-col items-center gap-4 border-2 border-gray-700 dark:border-blue-300 rounded-xl bg-gray-200 dark:bg-[#171836]" : "hidden";
    const [currentFlag] = languages.filter(lang => lang[2] === siteLang);

    return (
        <div className="relative w-8 h-8 lg:ml-10">
            <button onClick={onClick} className={`${currentFlag[0]} bg-cover bg-no-repeat bg-center w-8 h-8`}></button>

            <div className={`${popupView}`}>
                {
                    languages.map(lang => {
                        return <LanguageButton key={lang[1]} lang={lang} onLanguage={onSiteLanguage} active={siteLang} />
                    })
                }
            </div>
        </div>
    )
}

export default SiteLanguage;