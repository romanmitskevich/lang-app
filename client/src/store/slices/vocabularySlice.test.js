import vocabularyReducer, { vocabularySlice } from "./vocabularySlice";

const {
    setCurrentWordClass,
    setCurrentTopic,
    setCurrentDifficulty,
    setCurrentAlphabet,
    setCurrentPage,
    setPersonalVocabulary,
    setCurrentInput,
    setLimit,
    clearState
} = vocabularySlice.actions;

describe("vocabularyReducer", () => {
    test('Should return the initial state', () => {
        expect(vocabularyReducer(undefined, { type: undefined })).toEqual({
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
        });
    })

    test('setCurrentWordClass should handle undefined value', () => {
        const previousState = {
            currentWordClass: 2
        }

        expect(vocabularyReducer(previousState, setCurrentWordClass(undefined))).toEqual({
            currentWordClass: 0
        });
    })

    test('setCurrentWordClass should handle null value', () => {
        const previousState = {
            currentWordClass: 2
        }

        expect(vocabularyReducer(previousState, setCurrentWordClass(null))).toEqual({
            currentWordClass: 0
        });
    })

    test('Should handle setCurrentWordClass to an existing state', () => {
        const previousState = {
            currentWordClass: 2
        }

        expect(vocabularyReducer(previousState, setCurrentWordClass({ currentWordClass: 3 }))).toEqual({
            currentWordClass: 3
        });
    })

    test('setCurrentTopic should handle undefined value', () => {
        const previousState = {
            currentTopic: 5
        }

        expect(vocabularyReducer(previousState, setCurrentTopic(undefined))).toEqual({
            currentTopic: 0
        });
    })

    test('setCurrentTopic should handle null value', () => {
        const previousState = {
            currentTopic: 5
        }

        expect(vocabularyReducer(previousState, setCurrentTopic(null))).toEqual({
            currentTopic: 0
        });
    })

    test('Should handle setCurrentTopic to an existing state', () => {
        const previousState = {
            currentTopic: 5
        }

        expect(vocabularyReducer(previousState, setCurrentTopic({ currentTopic: 1 }))).toEqual({
            currentTopic: 1
        });
    })

    test('setCurrentDifficulty should handle undefined value', () => {
        const previousState = {
            currentDifficulty: 1
        }

        expect(vocabularyReducer(previousState, setCurrentDifficulty(undefined))).toEqual({
            currentDifficulty: 0
        });
    })

    test('setCurrentDifficulty should handle null value', () => {
        const previousState = {
            currentDifficulty: 1
        }

        expect(vocabularyReducer(previousState, setCurrentDifficulty(null))).toEqual({
            currentDifficulty: 0
        });
    })

    test('Should handle setCurrentDifficulty to an existing state', () => {
        const previousState = {
            currentDifficulty: 1
        }

        expect(vocabularyReducer(previousState, setCurrentDifficulty({ currentDifficulty: 3 }))).toEqual({
            currentDifficulty: 3
        });
    })

    test('Should handle setCurrentAlphabet to an existing state', () => {
        const previousState = {
            currentAlphabet: -1
        }

        expect(vocabularyReducer(previousState, setCurrentAlphabet())).toEqual({
            currentAlphabet: 1
        });
    })

    test('setCurrentPage should handle undefined value', () => {
        const previousState = {
            currentPage: 4
        }

        expect(vocabularyReducer(previousState, setCurrentPage(undefined))).toEqual({
            currentPage: 1
        });
    })

    test('setCurrentPage should handle null value', () => {
        const previousState = {
            currentPage: 4
        }

        expect(vocabularyReducer(previousState, setCurrentPage(null))).toEqual({
            currentPage: 1
        });
    })

    test('Should handle setCurrentPage to an existing state', () => {
        const previousState = {
            currentPage: 4
        }

        expect(vocabularyReducer(previousState, setCurrentPage({ currentPage: 1 }))).toEqual({
            currentPage: 1
        });
    })

    test('setPersonalVocabulary should handle undefined value', () => {
        const previousState = {
            personalVocabulary: "language.app@mail.ru"
        }

        expect(vocabularyReducer(previousState, setPersonalVocabulary(undefined))).toEqual({
            personalVocabulary: ""
        });
    })

    test('setPersonalVocabulary should handle null value', () => {
        const previousState = {
            personalVocabulary: "language.app@mail.ru"
        }

        expect(vocabularyReducer(previousState, setPersonalVocabulary(null))).toEqual({
            personalVocabulary: ""
        });
    })

    test('Should handle setPersonalVocabulary to an existing state', () => {
        const previousState = {
            personalVocabulary: ""
        }

        expect(vocabularyReducer(previousState, setPersonalVocabulary({ personalVocabulary: "language.app@mail.ru" }))).toEqual({
            personalVocabulary: "language.app@mail.ru"
        });
    })

    test('setCurrentInput should handle undefined value', () => {
        const previousState = {
            currentInput: "enlighten"
        }

        expect(vocabularyReducer(previousState, setCurrentInput(undefined))).toEqual({
            currentInput: ""
        });
    })

    test('setCurrentInput should handle null value', () => {
        const previousState = {
            currentInput: "enlighten"
        }

        expect(vocabularyReducer(previousState, setCurrentInput(null))).toEqual({
            currentInput: ""
        });
    })

    test('Should handle setCurrentInput to an existing state', () => {
        const previousState = {
            currentInput: "enlighten"
        }

        expect(vocabularyReducer(previousState, setCurrentInput({ currentInput: "enlighte" }))).toEqual({
            currentInput: "enlighte"
        });
    })

    test('setLimit should handle undefined value', () => {
        const previousState = {
            limit: 5
        }

        expect(vocabularyReducer(previousState, setLimit(undefined))).toEqual({
            limit: Math.trunc((window.innerHeight - 112) / 64) - 1
        });
    })

    test('setLimit should handle null value', () => {
        const previousState = {
            limit: 5
        }

        expect(vocabularyReducer(previousState, setLimit(null))).toEqual({
            limit: Math.trunc((window.innerHeight - 112) / 64) - 1
        });
    })

    test('Should handle setLimit to an existing state', () => {
        const previousState = {
            limit: 5
        }

        expect(vocabularyReducer(previousState, setLimit({ limit: 10 }))).toEqual({
            limit: 10
        });
    })

    test('Should handle clearState to an existing state', () => {
        const previousState = {
            currentPage: 6,
            currentWordClass: 2,
            currentTopic: 7,
            currentAlphabet: -1,
            currentDifficulty: 3,
            currentInput: "прив",
            personalVocabulary: "language.app@mail.ru"
        }

        expect(vocabularyReducer(previousState, clearState())).toEqual({
            currentPage: 1,
            currentWordClass: 0,
            currentTopic: 0,
            currentAlphabet: 1,
            currentDifficulty: 0,
            currentInput: "",
            personalVocabulary: ""
        });
    })
})