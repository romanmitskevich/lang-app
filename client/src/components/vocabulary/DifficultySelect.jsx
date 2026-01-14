import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useCurrentDifficultySelector } from "../../store/selectors/vocabularySelectors";
import { vocabularySlice } from "../../store/slices/vocabularySlice";
import Select from "../Select";

const DifficultySelect = () => {
    const { t } = useTranslation();
    const difficulties = t('difficulties', { returnObjects: true });

    const dispatch = useDispatch();

    const currentDifficulty = useSelector(useCurrentDifficultySelector);
    const { setCurrentPage, setCurrentDifficulty } = vocabularySlice.actions;

    const onDifficultySort = (e) => {
        dispatch(setCurrentPage({ currentPage: 1 }));
        dispatch(setCurrentDifficulty({ currentDifficulty: e.target.value }));
    };

    return (
        <Select header={t("vocabulary.sort.difficulty.all")} list={difficulties} onSort={onDifficultySort} current={currentDifficulty} view={0} />
    )
}

export default DifficultySelect;