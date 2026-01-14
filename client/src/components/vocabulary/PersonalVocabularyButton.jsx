import { useDispatch, useSelector } from "react-redux";
import { usePersonalVocabularySelector } from "../../store/selectors/vocabularySelectors";
import { transparentButton, transition, activeTransparentButton } from "../../utils/tailwind_classes";
import { vocabularySlice } from "../../store/slices/vocabularySlice";
import { useIsAuthorizedSelector, useUserEmailSelector } from "../../store/selectors/authorizationSelector";
import { useNavigate } from "react-router-dom";
import { ROUTHES } from "../../utils/constants";
import { useTranslation } from "react-i18next";

const PersonalVocabularyButton = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const userEmail = useSelector(useUserEmailSelector);
    const isAuthorized = useSelector(useIsAuthorizedSelector);
    const personalVocabulary = useSelector(usePersonalVocabularySelector);
    const { setCurrentPage, setPersonalVocabulary } = vocabularySlice.actions;

    const onPersonalVocabulary = (e) => {
        if (!isAuthorized || !userEmail) {
            navigate(ROUTHES.AUTHORIZATION);
        } else {
            dispatch(setCurrentPage({ currentPage: 1 }));
            dispatch(setPersonalVocabulary({ personalVocabulary: userEmail }));
        }
    };

    const buttonStyle = personalVocabulary ? activeTransparentButton : transparentButton;

    return (
        <button onClick={onPersonalVocabulary} className={`min-w-56 lg:w-40 h-10 px-2 ${buttonStyle} ${transition}`}>{t("vocabulary.sort.personalVocabulary")}</button>
    )
}

export default PersonalVocabularyButton;