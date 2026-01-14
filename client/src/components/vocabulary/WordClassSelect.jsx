import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useCurrentWordClassSelector, useWordClassesReselector } from "../../store/selectors/vocabularySelectors";
import { vocabularySlice } from "../../store/slices/vocabularySlice";
import Select from "../Select";

const WordClassSelect = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const wordClasses = useSelector(useWordClassesReselector);

    const currentWordClass = useSelector(useCurrentWordClassSelector);
    const { setCurrentPage, setCurrentWordClass } = vocabularySlice.actions;

    const onWordClassSort = (e) => {
        dispatch(setCurrentPage({ currentPage: 1 }));
        dispatch(setCurrentWordClass({ currentWordClass: e.target.value }));
    };

    return (
        <Select header={t("vocabulary.sort.wordClass")} list={wordClasses} onSort={onWordClassSort} current={currentWordClass} view={0} />
    )
}

export default WordClassSelect; 