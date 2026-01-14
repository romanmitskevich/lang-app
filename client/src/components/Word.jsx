import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useAddRemoveWordsSelector, useIsAuthorizedSelector, useShowModalSelector, useUserEmailSelector, useLearnLangSelector, useSiteLangSelector } from "../store/selectors/authorizationSelector";
import { useLoadingVocabularySelector, useTopicsReselector, useWordClassesReselector } from "../store/selectors/vocabularySelectors";
import { authorizationSlice } from "../store/slices/authorizationSlice";
import { fetchAddWordToPersonalVocabulary } from "../store/thunks/authThunks/fetchAddWordToPersonalVocabulary";
import { fetchRemoveWordFromPersonalVocabulary } from "../store/thunks/authThunks/fetchRemoveWordFromPersonalVocabulary";
import { ROUTHES } from "../utils/constants";
import { transition } from "../utils/tailwind_classes";
import Modal from "./Modal";

const timeouts = [];

const Word = ({ word, button, padding }) => {
    const { t } = useTranslation();
    const difficulties = t('difficulties', { returnObjects: true });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);
    const isAuthorized = useSelector(useIsAuthorizedSelector);
    const userEmail = useSelector(useUserEmailSelector);
    const isLoading = useSelector(useLoadingVocabularySelector);

    const addRemoveWords = useSelector(useAddRemoveWordsSelector);
    const showModal = useSelector(useShowModalSelector);

    const wordClasses = useSelector(useWordClassesReselector);
    const topics = useSelector(useTopicsReselector);

    const { setAddRemoveWords, setShowModal } = authorizationSlice.actions;

    const getTopic = (topic) => {
        switch (topic) {
            case t('vocabulary.wordHeader.topic'): return t('vocabulary.wordHeader.topic');
            default: return topics[topic - 1];
        }
    }

    const getWordClass = (wordClass) => {
        switch (wordClass) {
            case t('vocabulary.wordHeader.wordClass'): return t('vocabulary.wordHeader.wordClass');
            default: return wordClasses[wordClass - 1];
        }
    }

    const getDifficulty = (difficulty) => {
        switch (difficulty) {
            case t('vocabulary.wordHeader.difficulty'): return t('vocabulary.wordHeader.difficulty');
            default: return difficulties[difficulty - 1];
        }
    }

    const changeWords = async () => {
        if (showModal[1] === "add") {
            await dispatch(fetchAddWordToPersonalVocabulary({ words: [...addRemoveWords, word._id], email: userEmail }));
        } else {
            await dispatch(fetchRemoveWordFromPersonalVocabulary({ words: [...addRemoveWords, word._id], email: userEmail }));
        }
        dispatch(setAddRemoveWords({ words: [] }));
    }

    const createModal = (e) => {
        if (!showModal[0]) {
            dispatch(setShowModal({ showModal: [true, `${e.target.textContent === "✚" ? "add" : "remove"}`] }));
        }
    }

    const onAddRemoveWord = async (e) => {
        if (!isAuthorized || !userEmail) {
            navigate(ROUTHES.AUTHORIZATION);
        } else {
            clearTimeouts();
            createModal(e);
            await dispatch(setAddRemoveWords({ words: [...addRemoveWords, word._id] }));

            const timeout = setTimeout(() => {
                dispatch(setShowModal({ showModal: [false, ""] }));
                changeWords(e);
            }, 5000);

            timeouts.push(timeout);
        }
    }

    const clearTimeouts = () => {
        for (let item of timeouts) {
            clearTimeout(item);
        }

        timeouts.length = 0;
    }

    const onUndo = () => {
        dispatch(setShowModal({ showModal: [false, ""] }));
        clearTimeouts();
        dispatch(setAddRemoveWords({ words: [] }));
    }

    const buttonStyle = `min-w-5 text-xl text-gray-600 dark:text-blue-300 ${transition} hover:text-black dark:hover:text-orange-200 ${button === "✔" && "disabled:text-green-500 dark:disabled:text-green-500"} ${isLoading && "disabled:text-gray-400 dark:disabled:text-gray-400"} ${(button === "✚" || button === "✘") && "disabled:text-gray-400 dark:disabled:text-gray-400"} disabled:pointer-events-none`;

    return (
        <div className={`w-full min-h-16 flex items-center justify-between gap-3 text-black dark:text-white text-xl font-mono ${padding}`} >
            <p className="min-w-44 w-1/5 text-left">{word?.[learnLang]}</p>
            <p className="min-w-44 w-1/5 text-left">{word?.[siteLang]}</p>
            <p className="min-w-36 w-2/12 text-center">{getTopic(word?.topic)}</p>
            <p className="min-w-56 w-3/12 text-center">{getWordClass(word?.wordClass)}</p>
            <p className="min-w-36 w-2/12 text-center">{getDifficulty(word?.difficulty)}</p>
            <button onClick={onAddRemoveWord} className={buttonStyle} disabled={button === "✔" || isLoading || addRemoveWords?.includes(word?._id)}>{button}</button>
            <Modal onUndo={onUndo} />
        </div >
    )
}

export default Word;