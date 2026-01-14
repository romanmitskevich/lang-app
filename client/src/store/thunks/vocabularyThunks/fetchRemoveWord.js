import { createAsyncThunk } from "@reduxjs/toolkit";
import { removeWord } from "../../../service/vocabulary-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchRemoveWord = createAsyncThunk(
    THUNKS.REMOVE_WORD,
    async ({ word, siteLang, learnLang }, { rejectWithValue }) => {
        try {
            const result = await removeWord({ word, siteLang, learnLang });
            return result.data;
        } catch (error) {
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)