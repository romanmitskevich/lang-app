import { createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers } from "../../../service/auth-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchGetUsers = createAsyncThunk(
    THUNKS.RATING,
    async (_, { rejectWithValue }) => {
        try {
            const usersData = await getUsers();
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