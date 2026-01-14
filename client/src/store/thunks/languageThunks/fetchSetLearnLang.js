import { createAsyncThunk } from "@reduxjs/toolkit";
import { setLearnLang } from "../../../service/lang-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchSetLearnLang = createAsyncThunk(
    THUNKS.SET_LEARN_LANG,
    async ({ email, learnLang }, { rejectWithValue }) => {
        try {
            await setLearnLang({ email, learnLang });
        } catch (error) {
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)