import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useIsAuthorizedSelector, useUserEmailSelector, useUserWordsSelector } from "../store/selectors/authorizationSelector";
import { useCurrentIndexSelector, useGamesWordsSelector, useLoadingGamesSelector } from "../store/selectors/gamesSelector";
import { fetchAddWordToPersonalVocabulary } from "../store/thunks/authThunks/fetchAddWordToPersonalVocabulary";
import { ROUTHES } from "../utils/constants";
import { transition, transparentButton } from "../utils/tailwind_classes";

const AddWordToVocabularyButton = ({ index }) => {
    const { t } = useTranslation();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const isAuthorized = useSelector(useIsAuthorizedSelector);
    const userEmail = useSelector(useUserEmailSelector);
    const isLoading = useSelector(useLoadingGamesSelector);

    const words = useSelector(useGamesWordsSelector);
    const userWords = useSelector(useUserWordsSelector);
    const currentIndex = useSelector(useCurrentIndexSelector);

    const onAddWord = async (e) => {
        if (!isAuthorized || !userEmail) {
            navigate(ROUTHES.AUTHORIZATION);
        } else {
            await dispatch(fetchAddWordToPersonalVocabulary({ words: [words[index || currentIndex]._id], email: userEmail }));
        }
    }

    return (
        <button onClick={onAddWord} className={`w-32 p-1 ${transparentButton} ${transition}`} disabled={isLoading || userWords?.includes(words[index || currentIndex]?._id)}>{t('games.addToVocabularyButton')}</button>
    )
}

export default AddWordToVocabularyButton;