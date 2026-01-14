import api from "../http";
import { ROUTHES } from "../utils/constants.js";

const setLearnLang = async ({ email, learnLang }) => {
    return api.post(ROUTHES.LEARN_LANG, { email, learnLang });
}

const setSiteLang = async ({ email, siteLang }) => {
    return api.post(ROUTHES.SITE_LANG, { email, siteLang });
}

export { setLearnLang, setSiteLang };