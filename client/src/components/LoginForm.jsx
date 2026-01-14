import { Link, Navigate, useNavigate } from "react-router-dom";
import { ROUTHES, THUNKS } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { fetchAuthorizationUser } from "../store/thunks/authThunks/fetchAuthorizationUser";
import { useForm } from "react-hook-form";
import { useIsAuthorizedSelector, useLoadingAuthSelector, useSiteLangSelector } from "../store/selectors/authorizationSelector";
import { validateEmail } from "../helpers/validation-functions";
import { transition, loginInput, loginButton, validationError, title2, passwordInput, passwordDiv, showPassword } from "../utils/tailwind_classes.js";
import { useEffect, useState } from "react";
import Loader from "./Loader";
import { useTranslation } from "react-i18next";

const emailValidation = (t) => {
    return {
        required: t("validation.email"),
        maxLength: { value: 50, message: t("validation.emailLength") },
        validate: { customFn: (email) => validateEmail(email, t) }
    }
}

const passwordValidation = (t) => {
    return {
        required: t("validation.password"),
        minLength: { value: 6, message: t("validation.passwordMinLength") },
        maxLength: { value: 40, message: t("validation.passwordMaxLength") },
        pattern: {
            value: /^[\S]*$/,
            message: t("validation.passwordSpaces")
        }
    }
}

const LoginForm = () => {
    const { t, i18n } = useTranslation();
    const siteLang = useSelector(useSiteLangSelector);

    const { handleSubmit, register, formState: { errors }, setError, clearErrors } = useForm({ mode: 'onBlur' });

    const [hidePassword, setHidePassword] = useState(true);
    const [inputType, setInputType] = useState("password");

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const isAuthorized = useSelector(useIsAuthorizedSelector);
    const isLoading = useSelector(useLoadingAuthSelector);

    const onSubmit = async (data) => {
        const response = await dispatch(fetchAuthorizationUser(data));
        if (response.type !== `${THUNKS.AUTHORIZATION}/rejected`) {
            navigate(ROUTHES.MAIN_PAGE);
            i18n.changeLanguage(localStorage.getItem("siteLang"));
        } else {
            setError("email", { message: response?.payload?.errors?.email });
            setError("password", { message: response?.payload?.errors?.password });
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

    return (
        isLoading ? <Loader position={"absolute w-full top-1/2"} /> :
            <form onSubmit={handleSubmit(onSubmit)} className="relative flex items-center justify-center gap-12 flex-col max-w-[600px] w-full p-6 mt-20 rounded-xl bg-white border-4 border-gray-500 dark:border-blue-500">
                <h2 className={`${title2} text-black text-center`}>{t("authorization.loginForm.title")}</h2>
                <input {...register("email", emailValidation(t))} type="text" placeholder={t("authorization.mailPlaceholder")} className={`${loginInput} ${transition}`} />

                {errors.email && <p className={`${validationError} top-36`}>{errors.email.message}</p>}

                <div className={`${passwordDiv}`}>
                    <input {...register("password", passwordValidation(t))} type={inputType} placeholder={t("authorization.passwordPlaceholder")} className={`${passwordInput} ${transition}`} />
                    <button onClick={onHidePassword} className={`${hidePassword ? "bg-eye" : "bg-closed-eye"} ${showPassword}`}></button>
                </div>

                {errors.password && <p className={`${validationError} top-56`}>{errors.password.message}</p>}

                <button type="submit" className={`${loginButton} ${transition}`}>{t("authorization.loginForm.loginButton")}</button>
                <Link to={ROUTHES.REGISTRATION} className="text-blue-600">{t("authorization.loginForm.loginMessage")}</Link>
            </form>
    )
}

export default LoginForm;