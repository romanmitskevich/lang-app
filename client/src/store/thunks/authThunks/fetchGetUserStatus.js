import { createAsyncThunk } from "@reduxjs/toolkit";
import { getUserStatus } from "../../../service/auth-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchGetUserStatus = createAsyncThunk(
    THUNKS.USER_STATUS,
    async ({ email }, { rejectWithValue }) => {
        try {
            const usersData = await getUserStatus({ email });
            return usersData.data;
        } catch (error) {
            if (error.response && error.response.data) {
                return rejectWithValue(error.response.data);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)