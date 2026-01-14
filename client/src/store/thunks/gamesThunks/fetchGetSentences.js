import { createAsyncThunk } from "@reduxjs/toolkit";
import { getSentences } from "../../../service/games-service.js";
import { THUNKS } from "../../../utils/constants.js";

export const fetchGetSentences = createAsyncThunk(
    THUNKS.SECOND_GAME,
    async ({ difficulty, size }, { rejectWithValue }) => {
        try {
            const sentences = await getSentences({ difficulty, size });
            return sentences.data;
        } catch (error) {
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            } else {
                return rejectWithValue(error.message);
            }
        }
    }
)