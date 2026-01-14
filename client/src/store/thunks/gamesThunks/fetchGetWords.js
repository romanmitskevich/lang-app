import { createAsyncThunk } from "@reduxjs/toolkit";
import { getWords } from "../../../service/games-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchGetWords = createAsyncThunk(
    THUNKS.GAME_WORDS,
    async ({ difficulty, size, maxLength = -1, mode }, { rejectWithValue }) => {
        try {
            const words = await getWords({ difficulty, size, maxLength, mode });
            return words.data;
        } catch (error) {
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)