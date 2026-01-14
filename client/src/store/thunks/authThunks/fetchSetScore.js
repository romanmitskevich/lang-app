import { setScore } from "../../../service/auth-service.js";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { THUNKS } from "../../../utils/constants.js";

export const fetchSetScore = createAsyncThunk(
    THUNKS.SCORE,
    async ({ score, email }, { rejectWithValue }) => {
        try {
            const userData = await setScore({ score, email });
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