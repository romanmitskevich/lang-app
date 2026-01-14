export const ROUTHES = {
    MAIN_PAGE: "/",
    REGISTRATION: "/registration",
    AUTHORIZATION: "/authorization",
    REFRESH: "/refresh",
    VOCABULARY: "/vocabulary",
    ADD_WORD: "/add-word",
    REMOVE_WORD: "/remove-word",
    ADD_WORD_TO_PERSONAL_VOCABULARY: "/add-word-to-personal-vocabulary",
    REMOVE_WORD_FROM_PERSONAL_VOCABULARY: "/remove-word-from-personal-vocabulary",
    PROFILE: "/profile",
    GAMES: "/games",
    FIRST_GAME: "/translate-words",
    SECOND_GAME: "/make-sentences",
    THIRD_GAME: "/find-words",
    FOURTH_GAME: "/fillword",
    GET_WORDS: "/get-words",
    SCORE: "/score",
    PERSONAL_VOCABULARY: "/personal-vocabulary",
    RATING: "/rating",
    LOGOUT: "/logout",
    BAN_USER: "/ban-user",
    USER_STATUS: "/user-status",
    LEARN_LANG: "/set-learn-lang",
    SITE_LANG: "/set-site-lang"
}

export const SLICES = {
    AUTHORIZATION: "authorizationSlice",
    VOCABULARY: "vocabulary",
    GAMES: "gamesSlice",
    COMMON_SLICE: "commonSlice"
}

export const THUNKS = {
    AUTHORIZATION: "authorization-user",
    VOCABULARY: "get-vocabulary",
    ADD_WORD_TO_PERSONAL_VOCABULARY: "/add-word-to-personal-user-vocabulary",
    REMOVE_WORD_FROM_PERSONAL_VOCABULARY: "/remove-word-from-personal-user-vocabulary",
    REGISTRATION: "registration-user",
    GAME_WORDS: "get-words",
    SECOND_GAME: "get-words-to-make-sentences",
    SCORE: "set-score",
    RATING: "get-users",
    ADD_WORD: "/add-word-to-vocabulary",
    REMOVE_WORD: "/remove-word-from-vocabulary",
    BAN_USER: "/ban-user",
    USER_STATUS: "/get-user-status",
    SET_LEARN_LANG: "/set-learn-lang",
    SET_SITE_LANG: "/set-site-lang"
}

export const checkStatusRouthes = [ROUTHES.GAMES, ROUTHES.FIRST_GAME, ROUTHES.SECOND_GAME, ROUTHES.THIRD_GAME, ROUTHES.FOURTH_GAME, ROUTHES.PROFILE, ROUTHES.RATING];

export const EMAIL_REGEXP = /^(([^<>()[\].,;:\s@"]+(\.[^<>()[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/iu;

export const mainSliderImages = ["bg-main-photo", "bg-main-photo1", "bg-main-photo2"];
export const gamesImages = ["bg-translate", "bg-sentences", "bg-find-words", "bg-fillword"];
export const alphabets = {
    "en": "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
    "ru": "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ".split(""),
    "de": "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜẞ".split(""),
    "pl": "AĄBCĆDEĘFGHIJKLŁMNŃOÓPQRSŚTUVWXYZŹŻ".split("")
}

export const languages = [["bg-en", "English", "en"], ["bg-ru", "Русский", "ru"], ["bg-de", "Deutsch", "de"], ["bg-pl", "Polski", "pl"]];

export const modalElement = document.querySelector("#modal");

export const defaultUser = {
    email: "",
    id: "",
    isActivated: false,
    score: 0,
    username: "",
    words: [],
    role: 0,
    banned: false,
    siteLang: "en",
    learnLang: "ru"
}