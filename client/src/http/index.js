import axios from "axios";
import { ROUTHES } from "../utils/constants";

export const API_URL = "http://localhost:5000/api";

const api = axios.create({
    withCredentials: true,
    baseURL: API_URL
});

api.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
    config.headers.sitelang = localStorage.getItem("siteLang") || "en";
    config.headers.learnlang = localStorage.getItem("learnLang") || "ru";
    return config;
})

let retry = false;
api.interceptors.response.use((config) => {
    return config;
}, async (error) => {
    const request = error.config;
    if (error.response.status === 401 && error.config && !retry) {
        retry = true;
        try {
            const response = await api.get(ROUTHES.REFRESH);
            localStorage.setItem('token', response.data.accessToken);

            return api.request(request);
        } catch (e) {
            throw e;
        }
    }
    localStorage.setItem("unAuthorized", true);
    throw error;
})

export default api;