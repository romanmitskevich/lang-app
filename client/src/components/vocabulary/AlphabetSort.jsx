import { useDispatch, useSelector } from "react-redux";
import { useCurrentAlphabetSelector } from "../../store/selectors/vocabularySelectors";
import { transparentButton, transition } from "../../utils/tailwind_classes";
import { vocabularySlice } from "../../store/slices/vocabularySlice";
import { useTranslation } from "react-i18next";

const AlphabetSort = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const currentAlphabet = useSelector(useCurrentAlphabetSelector);
    const { setCurrentAlphabet } = vocabularySlice.actions;

    const onAlphabetSort = () => {
        dispatch(setCurrentAlphabet());
    };

    const alphabetArrowStyle = currentAlphabet === 1 ? "before:content-['↓']" : "before:content-['↑']";

    return (
        <button onClick={onAlphabetSort} className={`relative min-w-56 lg:min-w-40 h-10 pl-10 pr-3 ${transparentButton} ${alphabetArrowStyle} before:text-2xl before:absolute before:top-0.5 before:left-11 before:lg:left-3 ${transition}`}>{t("vocabulary.sort.alphabet")}</button>
    )
}

export default AlphabetSort;