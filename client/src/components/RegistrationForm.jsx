import { Link, Navigate, useNavigate } from "react-router-dom";
import { ROUTHES, THUNKS, languages } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { fetchRegistrationUser } from "../store/thunks/authThunks/fetchRegistrationUser.js";
import { useForm } from "react-hook-form";
import { useIsAuthorizedSelector, useLearnLangSelector, useLoadingAuthSelector, useSiteLangSelector } from "../store/selectors/authorizationSelector";
import { validateEmail, validatePassword } from "../helpers/validation-functions";
import { transition, loginInput, loginButton, validationError, title2, passwordDiv, passwordInput, showPassword } from "../utils/tailwind_classes.js";
import { useEffect, useState } from "react";
import Loader from "./Loader";
import { useTranslation } from "react-i18next";
import LanguageButton from "./language/LanguageButton";
import { authorizationSlice } from "../store/slices/authorizationSlice";

const emailValidation = (t) => {
    return {
        required: t("validation.email"),
        maxLength: { value: 50, message: t("validation.emailLength") },
        validate: { customFn: (email) => validateEmail(email, t) }
    }
}

const usernameValidation = (t) => {
    return {
        required: t("validation.username"),
        minLength: { value: 3, message: t("validation.usernameMinLength") },
        maxLength: { value: 50, message: t("validation.usernameMaxLength") },
        pattern: {
            value: /^[\S]*$/,
            message: t("validation.usernameSpaces")
        }
    }
}

const firstPasswordValidation = (t) => {
    return {
        required: t("validation.password"),
        validate: { customFn: (password, formData) => validatePassword(password, formData, t) },
        pattern: {
            value: /^[\S]*$/,
            message: t("validation.passwordSpaces")
        }
    }
}

const secondPasswordValidation = (t) => {
    return {
        required: t("validation.repeatPassword"),
        validate: { customFn: (password, formData) => validatePassword(password, formData, t) },
        pattern: {
            value: /^[\S]*$/,
            message: t("validation.passwordSpaces")
        }
    }
}

const RegistrationForm = () => {
    const { t } = useTranslation();
    const siteLang = useSelector(useSiteLangSelector);
    const learnLang = useSelector(useLearnLangSelector);
    const { setLearnLang } = authorizationSlice.actions;

    const { handleSubmit, register, formState: { errors }, setError, clearErrors } = useForm({ mode: 'onBlur' });

    const [hidePassword, setHidePassword] = useState(true);
    const [inputType, setInputType] = useState("password");

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const isAuthorized = useSelector(useIsAuthorizedSelector);
    const isLoading = useSelector(useLoadingAuthSelector);

    const onSubmit = async (data) => {
        const { email, username, password } = data;
        const response = await dispatch(fetchRegistrationUser({ email, username, password }));

        if (response.type !== `${THUNKS.REGISTRATION}/rejected`) {
            navigate(ROUTHES.MAIN_PAGE);
        } else {
            const validationErrors = response?.payload?.errors?.errors?.[0] || {};
            setError("email", { message: response?.payload?.errors?.email });
            setError("password", { message: response?.payload?.errors?.password });

            if (validationErrors.param) {
                setError(validationErrors.param, { message: validationErrors?.msg });
            }
        }
    }

    useEffect(() => {
        clearErrors();
    }, [siteLang, clearErrors]);

    if (isAuthorized) {
        return <Navigate to={ROUTHES.PROFILE} />;
    }

    const onHidePassword = (e) => {
        e.preventDefault();
        setInputType(inputType => inputType === "password" ? "text" : "password");
        setHidePassword(prev => !prev);
    }

    const onCopyPasteCut = (e) => {
        e.preventDefault();
        return false;
    }

    const onLanguage = (e, lang) => {
        e.preventDefault();
        e.stopPropagation();
        dispatch(setLearnLang({ learnLang: lang }));
        localStorage.setItem("learnLang", lang);
    }

    return (
        isLoading ? <Loader position={"absolute w-full top-1/2"} /> :
            <form onSubmit={handleSubmit(onSubmit)} className="relative flex flex-col items-center justify-center gap-12 sm:gap-11 max-w-[600px] w-full p-6 mt-20 rounded-xl bg-white border-4 border-gray-500 dark:border-blue-500">
                <h2 className={`${title2} text-black text-center`}>{t("authorization.registrationForm.title")}</h2>
                <input {...register("email", emailValidation(t))} type="text" placeholder={t("authorization.mailPlaceholder")} className={`${loginInput} ${transition}`} />

                {errors.email && <p className={`${validationError} top-[148px] sm:top-36`}>{errors.email.message}</p>}

                <input {...register("username", usernameValidation(t))} type="text" placeholder={t("authorization.registrationForm.usernamePlaceholder")} className={`${loginInput} ${transition}`} />

                {errors.username && <p className={`${validationError} top-[228px] sm:top-56`}>{errors.username.message}</p>}

                <div className={`${passwordDiv}`}>
                    <input {...register("password", firstPasswordValidation(t))} type={inputType} placeholder={t("authorization.passwordPlaceholder")} className={`${passwordInput} ${transition}`} />
                    <button onClick={onHidePassword} className={`${hidePassword ? "bg-eye" : "bg-closed-eye"} ${showPassword}`}></button>
                </div>

                <input {...register("passwordTwo", secondPasswordValidation(t))} type={"password"} placeholder={t("authorization.passwordRepeatPlaceholder")} className={`${loginInput} ${transition}`} onCopy={onCopyPasteCut} onPaste={onCopyPasteCut} onCut={onCopyPasteCut} />

                {(errors.password || errors.passwordTwo) && <p className={`${validationError} bottom-[336px] sm:bottom-80`}>{errors.password?.message || errors.passwordTwo?.message}</p>}

                <div className={`max-w-[408px] w-full flex flex-wrap items-center justify-center gap-5 text-xl text-black`}>
                    <p>{t("authorization.registrationForm.languageTitle")}:</p>
                    {
                        languages.map(lang => {
                            return <LanguageButton key={lang[1]} lang={lang} onLanguage={onLanguage} active={learnLang} />
                        })
                    }
                </div>

                <button type="submit" className={`${loginButton} ${transition}`}>{t("authorization.registrationForm.registrationButton")}</button>
                <Link to={ROUTHES.AUTHORIZATION} className="text-blue-600">{t("authorization.registrationForm.registrationMessage")}</Link>
            </form>
    )
}

export default RegistrationForm;