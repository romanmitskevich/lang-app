import { createAsyncThunk } from "@reduxjs/toolkit";
import { removeWordFromPersonalVocabulary } from "../../../service/auth-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchRemoveWordFromPersonalVocabulary = createAsyncThunk(
    THUNKS.REMOVE_WORD_FROM_PERSONAL_VOCABULARY,
    async ({ words, email }, { rejectWithValue }) => {
        try {
            const userData = await removeWordFromPersonalVocabulary({ words, email });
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