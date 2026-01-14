import { createAsyncThunk } from "@reduxjs/toolkit";
import { banUser } from "../../../service/auth-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchBanUser = createAsyncThunk(
    THUNKS.BAN_USER,
    async ({ email }, { rejectWithValue }) => {
        try {
            await banUser({ email });
        } catch (error) {
            if (error.response && error.response.data) {
                return rejectWithValue(error.response.data);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)