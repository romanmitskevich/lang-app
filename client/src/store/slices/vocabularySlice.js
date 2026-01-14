import { createSlice } from "@reduxjs/toolkit";
import { fetchGetVocabulary } from "../thunks/vocabularyThunks/fetchGetVocabulary.js";
import { SLICES } from "../../utils/constants.js";
import { fetchAddWord } from "../thunks/vocabularyThunks/fetchAddWord.js";
import { fetchRemoveWord } from "../thunks/vocabularyThunks/fetchRemoveWord.js";

const initialState = {
    words: [],
    amount: 0,
    wordClasses: [],
    currentWordClass: 0,
    topics: [],
    currentTopic: 0,
    currentDifficulty: 0,
    currentAlphabet: 1,
    currentPage: 1,
    personalVocabulary: "",
    currentInput: "",
    limit: Math.trunc((window.innerHeight - 112) / 64) - 1,
    error: "",
    isLoading: false
}

export const vocabularySlice = createSlice({
    name: SLICES.VOCABULARY,
    initialState,
    reducers: {
        setCurrentWordClass: (state, action) => {
            state.currentWordClass = action?.payload?.currentWordClass || 0;
        },
        setCurrentTopic: (state, action) => {
            state.currentTopic = action?.payload?.currentTopic || 0;
        },
        setCurrentDifficulty: (state, action) => {
            state.currentDifficulty = action?.payload?.currentDifficulty || 0;
        },
        setCurrentAlphabet: (state) => {
            state.currentAlphabet = state.currentAlphabet * (-1);
        },
        setCurrentPage: (state, action) => {
            state.currentPage = action?.payload?.currentPage || 1;
        },
        setPersonalVocabulary: (state, action) => {
            state.personalVocabulary = action?.payload?.personalVocabulary || "";
        },
        setCurrentInput: (state, action) => {
            state.currentInput = action?.payload?.currentInput || "";
        },
        setLimit: (state, action) => {
            state.limit = action?.payload?.limit || initialState.limit;
        },
        clearState: (state) => {
            state.currentPage = 1;
            state.currentWordClass = 0;
            state.currentTopic = 0;
            state.currentAlphabet = 1;
            state.currentDifficulty = 0;
            state.currentInput = "";
            state.personalVocabulary = "";
        }
    },

    extraReducers(builder) {
        builder.addCase(fetchGetVocabulary.pending, (state) => {
            state.error = "";
            state.isLoading = true;
        });

        builder.addCase(fetchGetVocabulary.fulfilled, (state, action) => {
            state.isLoading = false;
            state.words = action?.payload?.vocabulary;
            state.amount = action?.payload?.amount;
            state.wordClasses = action?.payload?.allWordClasses;
            state.topics = action?.payload?.allTopics;
        });

        builder.addCase(fetchGetVocabulary.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchAddWord.pending, (state) => {
            state.error = "";
            state.isLoading = true;
        });

        builder.addCase(fetchAddWord.fulfilled, (state) => {
            state.isLoading = false;
        });

        builder.addCase(fetchAddWord.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchRemoveWord.pending, (state) => {
            state.error = "";
            state.isLoading = true;
        });

        builder.addCase(fetchRemoveWord.fulfilled, (state) => {
            state.isLoading = false;
        });

        builder.addCase(fetchRemoveWord.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });
    }
})

export default vocabularySlice.reducer;