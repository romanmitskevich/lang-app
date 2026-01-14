import { useDispatch } from "react-redux";
import { orangeButton, transition } from "../../utils/tailwind_classes";
import { vocabularySlice } from "../../store/slices/vocabularySlice";
import { useTranslation } from "react-i18next";

const ClearFilters = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const { clearState } = vocabularySlice.actions;

    const onClearFilters = () => {
        dispatch(clearState());
    };

    return (
        <button onClick={onClearFilters} className={`min-w-64 min-h-14 px-2 ${orangeButton} ${transition}`}>{t("vocabulary.search.clearFilters")}</button>
    )
}

export default ClearFilters;