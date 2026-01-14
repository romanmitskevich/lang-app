import { createSelector } from "reselect";

export const useWordsSelector = state => state.vocabularySlice.words;
export const useAmountSelector = state => state.vocabularySlice.amount;

export const useWordClassesSelector = state => state.vocabularySlice.wordClasses;
export const useCurrentWordClassSelector = state => state.vocabularySlice.currentWordClass;

export const useTopicsSelector = state => state.vocabularySlice.topics;
export const useCurrentTopicSelector = state => state.vocabularySlice.currentTopic;

export const useCurrentDifficultySelector = state => state.vocabularySlice.currentDifficulty;

export const useCurrentAlphabetSelector = state => state.vocabularySlice.currentAlphabet;

export const useCurrentPageSelector = state => state.vocabularySlice.currentPage;

export const usePersonalVocabularySelector = state => state.vocabularySlice.personalVocabulary;

export const useCurrentInputSelector = state => state.vocabularySlice.currentInput;

export const useLimitSelector = state => state.vocabularySlice.limit;

export const useLoadingVocabularySelector = state => state.vocabularySlice.isLoading;

export const useWordClassesReselector = createSelector(useWordClassesSelector, (wordClasses) => wordClasses.map(wordClass => wordClass));
export const useTopicsReselector = createSelector(useTopicsSelector, (topics) => topics.map(topic => topic));