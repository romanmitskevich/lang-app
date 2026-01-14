import { createAsyncThunk } from "@reduxjs/toolkit";
import { registration } from "../../../service/auth-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchRegistrationUser = createAsyncThunk(
    THUNKS.REGISTRATION,
    async ({ email, username, password }, { rejectWithValue }) => {
        try {
            const userData = await registration({ email, username, password });
            return userData.data;
        } catch (error) {
            if (error.response && error.response.data) {
                return rejectWithValue(error.response.data);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)