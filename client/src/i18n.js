import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from "./utils/locales/en/translation.json";
import ruTranslation from "./utils/locales/ru/translation.json";
import deTranslation from "./utils/locales/de/translation.json";
import plTranslation from "./utils/locales/pl/translation.json";

const resources = {
    en: {
        translation: enTranslation
    },
    ru: {
        translation: ruTranslation
    },
    de: {
        translation: deTranslation
    },
    pl: {
        translation: plTranslation
    },
};

i18n.use(initReactI18next)
    .init({
        resources,
        lng: localStorage.getItem("siteLang") || "en",
        fallbackLng: "en",

        interpolation: {
            escapeValue: false
        }
    });


export default i18n;