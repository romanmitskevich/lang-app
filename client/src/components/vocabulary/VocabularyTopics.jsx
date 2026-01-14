import { useDispatch, useSelector } from "react-redux";
import { useTopicsReselector } from "../../store/selectors/vocabularySelectors";
import { vocabularySlice } from "../../store/slices/vocabularySlice";
import TransparentButton from "../TransparentButton";
import React from "react";
import { useTranslation } from "react-i18next";

const VocabularyTopics = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const topics = useSelector(useTopicsReselector);

    const { setCurrentPage, setCurrentTopic } = vocabularySlice.actions;

    const onTopicSort = (e) => {
        dispatch(setCurrentPage({ currentPage: 1 }));
        dispatch(setCurrentTopic({ currentTopic: Number(e.target.value) }));
    };

    return (
        <div style={{ maxHeight: `${window.innerHeight}px` }} className={`w-full min-w-56 min-[425px]:max-w-80 xl:w-1/5 flex flex-col items-center gap-4 p-4 overflow-y-scroll scrollbar scrollbar-w-2 scrollbar-thumb-gray-400 dark:scrollbar-thumb-blue-300 scrollbar-track-gray-400/20 dark:scrollbar-track-blue-300/20 scrollbar-thumb-rounded-full scrollbar-track-rounded-full`}>
            <p className="text-3xl font-medium font-mono text-gray-600 dark:text-blue-300">{t("vocabulary.topics.title")}</p>
            <TransparentButton onClick={onTopicSort} value={0} content={t("vocabulary.topics.all")} view={"topic"} />
            {
                topics?.map((topic, index) => {
                    return <TransparentButton key={topic} onClick={onTopicSort} value={index + 1} content={topic} view={"topic"} />
                })
            }
        </div>
    )
}

export default React.memo(VocabularyTopics);