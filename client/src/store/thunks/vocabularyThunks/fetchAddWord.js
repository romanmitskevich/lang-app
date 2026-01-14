import { createAsyncThunk } from "@reduxjs/toolkit";
import { addWord } from "../../../service/vocabulary-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchAddWord = createAsyncThunk(
    THUNKS.ADD_WORD,
    async ({ word, siteLang, learnLang }, { rejectWithValue }) => {
        try {
            const result = await addWord({ word, siteLang, learnLang });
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