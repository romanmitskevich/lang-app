import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authorizationSlice from "./slices/authorizationSlice.js";
import vocabularySlice from "./slices/vocabularySlice.js";
import gamesSlice from "./slices/gamesSlice.js";
import commonSlice from "./slices/commonSlice.js";

export const rootReducer = combineReducers({ authorizationSlice, vocabularySlice, gamesSlice, commonSlice });

export const setupStore = () => {
    return configureStore({
        reducer: rootReducer
    });
}