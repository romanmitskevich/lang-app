import { gamesUserInput, loginButton, transition, validationError } from "../../utils/tailwind_classes";
import capitalize from "lodash/capitalize";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRemoveWord } from "../../store/thunks/vocabularyThunks/fetchRemoveWord";
import { useTranslation } from "react-i18next";
import { useLearnLangSelector, useSiteLangSelector } from "../../store/selectors/authorizationSelector";

const wordValidation = (t) => {
    return {
        required: t("validation.removeForm.requiredMessage"),
        minLength: { value: 2, message: t("validation.minLength") },
        maxLength: { value: 40, message: t("validation.maxLength") },
        pattern: {
            value: /^[\S]*$/,
            message: t("validation.spaces")
        }
    }
}

const RemoveWordModal = ({ setShowModal }) => {
    const { t } = useTranslation();

    const { handleSubmit, register, formState: { errors }, setError, clearErrors } = useForm({ mode: 'onBlur' });
    const dispatch = useDispatch();
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);

    const [currentInput, setCurrentInput] = useState("");

    const onChangeInput = async (e) => {
        clearErrors("incorrectWord");
        setCurrentInput(capitalize(e.target.value.trim()));
    }

    const onRemove = async (data) => {
        const response = await dispatch(fetchRemoveWord({ word: data, siteLang, learnLang }));

        if (response?.payload?.deleted === 0) {
            setError("incorrectWord", { message: t("validation.removeForm.noWord") });
        } else {
            setShowModal([false, ""]);
        }
    }

    return (
        <form onSubmit={handleSubmit(onRemove)} className="relative w-full flex flex-col items-center gap-5">
            <input {...register(`word`, wordValidation(t))} onChange={onChangeInput} value={currentInput} type="text" className={`w-4/5 h-9 p-1 ${gamesUserInput} ${transition}`} placeholder={t("vocabulary.inputPlaceholder")} />

            {errors && <p className={`${validationError} bottom-11`}>{Object.values(errors)[0]?.message}</p>}

            <button type="submit" className={`mt-5 ${loginButton} ${transition}`}>{t("vocabulary.inputPlaceholder")}</button>
        </form>
    )
}

export default RemoveWordModal;