import { createAsyncThunk } from "@reduxjs/toolkit";
import { authorization } from "../../../service/auth-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchAuthorizationUser = createAsyncThunk(
    THUNKS.AUTHORIZATION,
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const userData = await authorization({ email, password });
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