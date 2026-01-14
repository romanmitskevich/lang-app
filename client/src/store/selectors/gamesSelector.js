export const useGamesWordsSelector = state => state.gamesSlice.words;
export const useGamesSentencesSelector = state => state.gamesSlice.sentences;

export const useLoadingGamesSelector = state => state.gamesSlice.isLoading;

export const useGamesDifficultySelector = state => state.gamesSlice.currentDifficulty;
export const useCurrentGameModeSelector = state => state.gamesSlice.currentGameMode;

export const useCurrentWordsSelector = state => state.gamesSlice.currentWords;

export const useStartGameSelector = state => state.gamesSlice.startGame;
export const useEndGameSelector = state => state.gamesSlice.endGame;

export const useMatrixSelector = state => state.gamesSlice.matrix;

export const useCurrentUserScoreSelector = state => state.gamesSlice.currentUserScore;
export const useUserAnswersSelector = state => state.gamesSlice.userAnswers;

export const useUserInputSelector = state => state.gamesSlice.userInput;
export const useUserErrorSelector = state => state.gamesSlice.userError;

export const useCurrentTaskSelector = state => state.gamesSlice.currentTask;
export const useCurrentIndexSelector = state => state.gamesSlice.currentIndex;
export const useCheckSentenceSelector = state => state.gamesSlice.checkSentence;