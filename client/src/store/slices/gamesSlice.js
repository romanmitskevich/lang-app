import { createSlice } from "@reduxjs/toolkit";
import { SLICES } from "../../utils/constants.js";
import { fetchGetWords } from "../thunks/gamesThunks/fetchGetWords.js";
import { fetchGetSentences } from "../thunks/gamesThunks/fetchGetSentences.js";

const initialState = {
    words: [],
    sentences: [],
    error: "",
    isLoading: false,
    currentDifficulty: 1,
    currentWords: [],
    startGame: false,
    endGame: false,
    matrix: [],
    currentUserScore: 0,
    userAnswers: [],
    userInput: "",
    userError: false,
    currentTask: "",
    currentIndex: 0,
    checkSentence: false,
    currentGameMode: "input"
}

export const gamesSlice = createSlice({
    name: SLICES.GAMES,
    initialState,
    reducers: {
        setWords: (state, action) => {
            state.words = action?.payload?.words || [];
        },
        setSentences: (state, action) => {
            state.sentences = action?.payload?.sentences || [];
        },
        setCurrentDifficulty: (state, action) => {
            state.currentDifficulty = action?.payload?.currentDifficulty || 1;
            state.endGame = false;
            state.userAnswers = [];
            state.currentUserScore = 0;
        },
        setCurrentWords: (state, action) => {
            state.currentWords = action?.payload?.currentWords || [];
        },
        setStartGame: (state) => {
            state.startGame = true;
            state.userAnswers = [];
            state.currentUserScore = 0;
        },
        setEndGameFalse: (state) => {
            state.endGame = false;
        },
        setMatrix: (state, action) => {
            state.matrix = action?.payload?.matrix || [];
        },
        setCurrentUserScore: (state, action) => {
            state.currentUserScore = action?.payload?.currentUserScore || 0;
        },
        setUserAnswers: (state, action) => {
            state.userAnswers = action?.payload?.userAnswers || [];
        },
        setUserInput: (state, action) => {
            state.userInput = action?.payload?.userInput || "";
        },
        setUserError: (state, action) => {
            state.userError = action?.payload?.userError || false;
        },
        setEndGameState: (state) => {
            state.sentences = [];
            state.currentWords = [];
            state.startGame = false;
            state.endGame = true;
            state.matrix = [];
            state.userInput = "";
            state.userError = false;
            state.currentTask = "";
            state.currentIndex = 0;
            state.checkSentence = false;
        },
        setCurrentTask: (state, action) => {
            state.currentTask = action?.payload?.currentTask || "";
        },
        setCurrentIndex: (state) => {
            state.currentIndex = state.currentIndex + 1;
        },
        setCheckSentence: (state, action) => {
            state.checkSentence = action?.payload?.checkSentence || false;
        },
        setCurrentGameMode: (state, action) => {
            state.currentGameMode = action?.payload?.currentGameMode || "input";
            state.endGame = false;
            state.userAnswers = [];
            state.currentUserScore = 0;
        },
        setInitialState: (state) => {
            state.words = [];
            state.sentences = [];
            state.isLoading = false;
            state.currentWords = [];
            state.startGame = false;
            state.endGame = false;
            state.matrix = [];
            state.currentUserScore = 0;
            state.userAnswers = [];
            state.userInput = "";
            state.userError = false;
            state.currentTask = "";
            state.currentIndex = 0;
            state.checkSentence = false;
        }
    },

    extraReducers(builder) {
        builder.addCase(fetchGetWords.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchGetWords.fulfilled, (state, action) => {
            state.isLoading = false;
            state.words = action?.payload?.words;
        });

        builder.addCase(fetchGetWords.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchGetSentences.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchGetSentences.fulfilled, (state, action) => {
            state.isLoading = false;
            state.sentences = action?.payload?.sentences;
        });

        builder.addCase(fetchGetSentences.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });
    }
})

export default gamesSlice.reducer;