import Logout from "../components/Logout";
import { useAuthSelector, useLoadingAuthSelector } from "../store/selectors/authorizationSelector";
import { useSelector } from "react-redux";
import { container, title2, transition, transparentButton } from "../utils/tailwind_classes.js";
import { useNavigate } from "react-router-dom";
import { ROUTHES } from "../utils/constants";
import { useTranslation } from "react-i18next";
import LearnLanguage from "../components/language/LearnLanguage";

const ProfilePage = () => {
    const { t } = useTranslation();

    const navigate = useNavigate();
    const { user } = useSelector(useAuthSelector);
    const isLoading = useSelector(useLoadingAuthSelector);

    const onVocabulary = () => {
        navigate(ROUTHES.VOCABULARY, { state: { personal: true } });
    }

    return (
        <div className={`${container} mt-10 gap-12 mb-20`} >
            <h2 className={`${title2} text-black dark:text-orange-200`}>{t('profile.title')}</h2>

            <div className="w-full flex flex-col gap-10 text-gray-700 dark:text-white text-2xl">
                <p>{t('profile.username')} {user?.username} {user?.banned && t('profile.banned')}</p>
                <p>{t('profile.mail')} {user?.email} {user?.isActivated ? t('profile.activeMail') : t('profile.nonActiveMail')}</p>
                <span className="flex items-center gap-1">{t('profile.score')} {user?.score} <span className="bg-score bg-contain bg-center bg-no-repeat w-4 h-4"></span></span>
                <p>{t('profile.wordsAmount')} {user?.words?.length || 0}</p>
            </div>

            <LearnLanguage />

            <button onClick={onVocabulary} className={`min-w-56 p-3 ${transparentButton} ${transition}`} disabled={isLoading}>{t('profile.personalVocabulary')}</button>
            <Logout />
        </div >
    )
}

export default ProfilePage;