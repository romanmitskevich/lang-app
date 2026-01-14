import { paginationButton, transition } from "../../utils/tailwind_classes";
import { useDispatch, useSelector } from "react-redux";
import { useAmountSelector, useCurrentPageSelector, useLimitSelector } from "../../store/selectors/vocabularySelectors";
import { vocabularySlice } from "../../store/slices/vocabularySlice";
import { useMemo } from "react";

const Pagination = () => {
    const dispatch = useDispatch();

    const currentPage = useSelector(useCurrentPageSelector);
    const { setCurrentPage } = vocabularySlice.actions;

    const limit = useSelector(useLimitSelector);
    const amount = useSelector(useAmountSelector);

    const lastPage = useMemo(() => Math.ceil(amount / limit), [amount, limit]);

    const onNextPage = () => {
        dispatch(setCurrentPage({ currentPage: currentPage + 1 }));
    };

    const onPreviousPage = () => {
        dispatch(setCurrentPage({ currentPage: currentPage - 1 }));
    };

    const onFirstPage = () => {
        dispatch(setCurrentPage({ currentPage: 1 }));
    };

    const onLastPage = () => {
        dispatch(setCurrentPage({ currentPage: lastPage }));
    };

    return (
        <div className="w-full flex items-center justify-center gap-2 sm:gap-5">
            <button onClick={onFirstPage} className={`${paginationButton} ${transition}`} disabled={currentPage === 1}>&lt;&lt;</button>
            <button onClick={onPreviousPage} className={`${paginationButton} ${transition}`} disabled={currentPage === 1}>&lt;</button>
            <p className={`min-w-28 h-12 px-2 bg-gray-400 dark:bg-orange-200 border-2 border-gray-800 dark:border-blue-700 rounded-2xl text-2xl font-mono font-medium text-center leading-loose`}>{currentPage} / {lastPage || 1}</p>
            <button onClick={onNextPage} className={`${paginationButton} ${transition}`} disabled={currentPage === lastPage || lastPage === 0}>&gt;</button>
            <button onClick={onLastPage} className={`${paginationButton} ${transition}`} disabled={currentPage === lastPage || lastPage === 0}>&gt;&gt;</button>
        </div>
    )
}

export default Pagination;