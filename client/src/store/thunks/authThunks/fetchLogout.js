import { createAsyncThunk } from "@reduxjs/toolkit";
import { logout } from "../../../service/auth-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchLogout = createAsyncThunk(
    THUNKS.LOGOUT,
    async (_, { rejectWithValue }) => {
        try {
            const userData = await logout();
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