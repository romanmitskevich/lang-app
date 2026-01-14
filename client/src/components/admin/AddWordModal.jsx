import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { fetchAddWord } from "../../store/thunks/vocabularyThunks/fetchAddWord";
import { gamesUserInput, loginButton, transition, validationError } from "../../utils/tailwind_classes";
import capitalize from "lodash/capitalize";
import Select from "../Select";
import { useTopicsReselector, useWordClassesReselector } from "../../store/selectors/vocabularySelectors";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLearnLangSelector, useSiteLangSelector } from "../../store/selectors/authorizationSelector";

const wordValidation = (t) => {
    return {
        required: t("validation.addForm.requiredMessage"),
        minLength: { value: 2, message: t("validation.minLength") },
        maxLength: { value: 40, message: t("validation.maxLength") },
        pattern: {
            value: /^[\S]*$/,
            message: t("validation.spaces")
        }
    }
}

const AddWordModal = ({ setShowModal }) => {
    const { t } = useTranslation();
    const difficulties = t('difficulties', { returnObjects: true });

    const { handleSubmit, register, formState: { errors }, setError, clearErrors } = useForm({ mode: 'onBlur' });
    const dispatch = useDispatch();
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);

    const topics = useSelector(useTopicsReselector);
    const wordClasses = useSelector(useWordClassesReselector);

    const [currentTopic, setCurrentTopic] = useState(0);
    const [currentWordClass, setCurrentWordClass] = useState(0);
    const [currentDifficulty, setCurrentDifficulty] = useState(0);

    const onAdd = async (obj) => {
        if (currentTopic === 0 || currentWordClass === 0 || currentDifficulty === 0) {
            return setError("description", { message: t("validation.addForm.requiredMessage") });
        }

        const data = Object.fromEntries(Object.entries(obj).map(item => [item[0], capitalize(item[1])]));

        if (!/^[a-z]+$/gi.test(data.en)) {
            return setError("en", { message: t("validation.addForm.firstLangMessage") });
        }

        if (!/^[а-я]+$/gi.test(data.ru)) {
            return setError("ru", { message: t("validation.addForm.secondLangMessage") });
        }

        if (!/^[a-zäöüßẞ]+$/gi.test(data.de)) {
            return setError("de", { message: t("validation.addForm.thirdLangMessage") });
        }

        if (!/^[a-pr-uwy-ząćęłńóśźż]+$/gi.test(data.pl)) {
            return setError("pl", { message: t("validation.addForm.fourthLangMessage") });
        }

        data.topic = currentTopic;
        data.wordClass = currentWordClass;
        data.difficulty = currentDifficulty;

        await dispatch(fetchAddWord({ word: data, siteLang, learnLang }));
        setShowModal([false, ""]);
    }

    const onTopicChoose = (e) => {
        clearErrors("description");
        setCurrentTopic(e.target.value);
    }

    const onWordClassChoose = (e) => {
        clearErrors("description");
        setCurrentWordClass(e.target.value);
    }

    const onDifficultyChoose = (e) => {
        clearErrors("description");
        setCurrentDifficulty(e.target.value);
    }

    return (
        <form onSubmit={handleSubmit(onAdd)} className="relative w-full flex flex-col items-center gap-5">
            <input {...register(`en`, wordValidation(t))} type="text" className={`w-4/5 h-9 p-1 ${gamesUserInput} ${transition}`} placeholder={t("vocabulary.wordHeader.en")} />
            <input {...register(`ru`, wordValidation(t))} type="text" className={`w-4/5 h-9 p-1 ${gamesUserInput} ${transition}`} placeholder={t("vocabulary.wordHeader.ru")} />
            <input {...register(`de`, wordValidation(t))} type="text" className={`w-4/5 h-9 p-1 ${gamesUserInput} ${transition}`} placeholder={t("vocabulary.wordHeader.de")} />
            <input {...register(`pl`, wordValidation(t))} type="text" className={`w-4/5 h-9 p-1 ${gamesUserInput} ${transition}`} placeholder={t("vocabulary.wordHeader.pl")} />

            <Select header={t("vocabulary.wordHeader.topic")} list={topics} onSort={onTopicChoose} current={currentTopic} view={1} />
            <Select header={t("vocabulary.wordHeader.wordClass")} list={wordClasses} onSort={onWordClassChoose} current={currentWordClass} view={1} />
            <Select header={t("vocabulary.wordHeader.difficulty")} list={difficulties} onSort={onDifficultyChoose} current={currentDifficulty} view={1} />

            {errors && <p className={`${validationError} bottom-11`}>{Object.values(errors)[0]?.message}</p>}

            <button type="submit" className={`mt-5 ${loginButton} ${transition}`}>{t("admin.addModal.addButton")}</button>
        </form>
    )
}

export default AddWordModal;