import { EMAIL_REGEXP } from "../utils/constants";

export const validatePassword = (password, formData, t) => {
    const firstPassword = formData.password;
    const secondPassword = formData.passwordTwo;
    if (firstPassword && secondPassword) {
        if (firstPassword === secondPassword) {
            return firstPassword.length > 5 && firstPassword.length < 41 ? true : t("validation.passwordLength");
        } else {
            return t("validation.nonEqualPasswords");
        }
    } else {
        return t("validation.emptyFields");
    }
}

export const validateEmail = (email, t) => {
    return EMAIL_REGEXP.test(email) ? true : t("validation.invalidEmail");
}
