import { createAsyncThunk } from "@reduxjs/toolkit";
import { getVocabulary } from "../../../service/vocabulary-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchGetVocabulary = createAsyncThunk(
    THUNKS.VOCABULARY,
    async ({ page, limit, wordClass, topic, alphabet, difficulty, findWord, email, siteLang, learnLang }, { rejectWithValue }) => {
        try {
            const vocabulary = await getVocabulary({ page, limit, wordClass, topic, alphabet, difficulty, findWord, email, siteLang, learnLang });
            return vocabulary.data;
        } catch (error) {
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)