const COOKIE_MAX_AGE_IN_MILLISECONDS = 15 * 24 * 60 * 60 * 1000;

export { COOKIE_MAX_AGE_IN_MILLISECONDS };

export const mailLanguages = {
    messageUrlLang: {
        en: "Account activation for",
        ru: "Активация аккаунта для",
        de: "Kontoaktivierung für",
        pl: "Aktywacja konta dla"
    },
    messageHeaderLang: {
        en: "To activate your account, follow the link",
        ru: "Для активации аккаунта перейдите по ссылке",
        de: "Um Ihr Konto zu aktivieren, folgen Sie dem Link",
        pl: "Aby aktywować konto, kliknij link"
    }
}

export const errorsLanguages = {
    validationError: {
        en: "Validation error!",
        ru: "Ошибка валидации!",
        de: "Validierungsfehler!",
        pl: "Błąd weryfikacji!"
    },
    nonAuthorized: {
        en: "The user is not authorized!",
        ru: "Пользователь не авторизован!",
        de: "Der Benutzer ist nicht berechtigt!",
        pl: "Użytkownik nie ma uprawnień!"
    },
    serverError: {
        en: "Unexpected server error!",
        ru: "Непредвиденная ошибка сервера!",
        de: "Unerwarteter Serverfehler!",
        pl: "Nieoczekiwany błąd serwera!"
    },
    emailNotExist: {
        en: "No user found with this email!",
        ru: "Пользователь с таким email не найден!",
        de: "Kein Benutzer mit dieser E-Mail gefunden!",
        pl: "Nie znaleziono użytkownika o tym e-mailu!"
    },
    emailExist: {
        en: "A user with this email address already exists!",
        ru: "Пользователь с таким почтовым адресом уже существует!",
        de: "Ein Benutzer mit dieser E-Mail-Adresse existiert bereits!",
        pl: "Użytkownik o tym adresie e-mail już istnieje!"
    },
    passwordError: {
        en: "Password entered incorrectly!",
        ru: "Пароль введен неверно!",
        de: "Passwort falsch eingegeben!",
        pl: "Hasło wprowadzone niepoprawnie!"
    },
    activationLinkError: {
        en: "The link to activate your account is incorrect!",
        ru: "Ссылка для активации аккаунта некорректна!",
        de: "Der Link zur Aktivierung Ihres Kontos ist falsch!",
        pl: "Link do aktywacji konta jest nieprawidłowy!"
    },
    emailValidatorError: {
        en: "Mail not validated!",
        ru: "Почта не валидна!",
        de: "E-Mail nicht validiert!",
        pl: "Poczta nie została zweryfikowana!"
    },
    usernameValidatorError: {
        en: "The username must contain at least 3 and be less than 50 characters!",
        ru: "Имя пользователя должно содержать не менее 3 и не более 50 символов!",
        de: "Der Benutzername muss mindestens 3 und weniger als 50 Zeichen enthalten!",
        pl: "Nazwa użytkownika musi zawierać co najmniej 3 i mniej niż 50 znaków!"
    },
    passwordValidatorError: {
        en: "The password must contain at least 6 and be less than 40 characters!",
        ru: "Пароль должен содержать не менее 6 и не более 40 символов!",
        de: "Das Passwort muss mindestens 6 und weniger als 40 Zeichen enthalten!",
        pl: "Hasło musi zawierać co najmniej 6 i być krótsze niż 40 znaków!"
    }
}