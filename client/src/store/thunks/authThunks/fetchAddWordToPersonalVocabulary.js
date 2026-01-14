import { createAsyncThunk } from "@reduxjs/toolkit";
import { addWordToPersonalVocabulary } from "../../../service/auth-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchAddWordToPersonalVocabulary = createAsyncThunk(
    THUNKS.ADD_WORD_TO_PERSONAL_VOCABULARY,
    async ({ words, email }, { rejectWithValue }) => {
        try {
            const userData = await addWordToPersonalVocabulary({ words, email });
            return userData.data;
        } catch (error) {
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)