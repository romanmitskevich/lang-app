import { useDispatch, useSelector } from "react-redux";
import { useCurrentInputSelector } from "../../store/selectors/vocabularySelectors";
import { gamesUserInput, transition } from "../../utils/tailwind_classes";
import { vocabularySlice } from "../../store/slices/vocabularySlice";
import capitalize from "lodash/capitalize";
import { useTranslation } from "react-i18next";

const SearchInput = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const currentInput = useSelector(useCurrentInputSelector);
    const { setCurrentPage, setCurrentInput } = vocabularySlice.actions;

    const onInputChange = (e) => {
        dispatch(setCurrentPage({ currentPage: 1 }));
        dispatch(setCurrentInput({ currentInput: capitalize(e.target.value.trim()) }));
    };

    return (
        <input type="search" value={currentInput} onChange={onInputChange} className={`max-w-[560px] w-full h-10 p-1 ${gamesUserInput} ${transition}`} placeholder={t("vocabulary.inputPlaceholder")} maxLength={40}></input>
    )
}

export default SearchInput;