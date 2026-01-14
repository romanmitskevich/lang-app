import { createAsyncThunk } from "@reduxjs/toolkit";
import { setSiteLang } from "../../../service/lang-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchSetSiteLang = createAsyncThunk(
    THUNKS.SET_SITE_LANG,
    async ({ email, siteLang }, { rejectWithValue }) => {
        try {
            await setSiteLang({ email, siteLang });
        } catch (error) {
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)