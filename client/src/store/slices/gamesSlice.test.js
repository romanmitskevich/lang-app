import gamesReducer, { gamesSlice } from "./gamesSlice";

const {
    setWords,
    setSentences,
    setCurrentDifficulty,
    setCurrentWords,
    setStartGame,
    setEndGameFalse,
    setMatrix,
    setCurrentUserScore,
    setUserAnswers,
    setUserInput,
    setUserError,
    setEndGameState,
    setCurrentTask,
    setCurrentIndex,
    setCheckSentence,
    setCurrentGameMode,
    setInitialState
} = gamesSlice.actions;

describe("gamesReducer", () => {
    test('Should return the initial state', () => {
        expect(gamesReducer(undefined, { type: undefined })).toEqual({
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
        });
    })

    test('setWords should handle undefined value', () => {
        const previousState = {
            words: ["first", "second"]
        }

        expect(gamesReducer(previousState, setWords(undefined))).toEqual({
            words: []
        });
    })

    test('setWords should handle null value', () => {
        const previousState = {
            words: ["first", "second"]
        }

        expect(gamesReducer(previousState, setWords(null))).toEqual({
            words: []
        });
    })

    test('Should handle setWords to an existing state', () => {
        const previousState = {
            words: ["first", "second"]
        }

        expect(gamesReducer(previousState, setWords({ words: ["third", "fourth"] }))).toEqual({
            words: ["third", "fourth"]
        });
    })

    test('setSentences should handle undefined value', () => {
        const previousState = {
            sentences: ["First second third", "One two three"]
        }

        expect(gamesReducer(previousState, setSentences(undefined))).toEqual({
            sentences: []
        });
    })

    test('setSentences should handle null value', () => {
        const previousState = {
            sentences: ["First second third", "One two three"]
        }

        expect(gamesReducer(previousState, setSentences(null))).toEqual({
            sentences: []
        });
    })

    test('Should handle setSentences to an existing state', () => {
        const previousState = {
            sentences: ["First second third", "One two three"]
        }

        expect(gamesReducer(previousState, setSentences({ sentences: ["Eleven ten, nine", "Banana, apple, cherry."] }))).toEqual({
            sentences: ["Eleven ten, nine", "Banana, apple, cherry."]
        });
    })

    test('setCurrentDifficulty should handle undefined value', () => {
        const previousState = {
            currentDifficulty: 2,
            endGame: true,
            userAnswers: ["one", "two"],
            currentUserScore: 50
        }

        expect(gamesReducer(previousState, setCurrentDifficulty(undefined))).toEqual({
            currentDifficulty: 1,
            endGame: false,
            userAnswers: [],
            currentUserScore: 0
        });
    })

    test('setCurrentDifficulty should handle null value', () => {
        const previousState = {
            currentDifficulty: 2,
            endGame: true,
            userAnswers: ["one", "two"],
            currentUserScore: 50
        }

        expect(gamesReducer(previousState, setCurrentDifficulty(null))).toEqual({
            currentDifficulty: 1,
            endGame: false,
            userAnswers: [],
            currentUserScore: 0
        });
    })

    test('Should handle setCurrentDifficulty to an existing state', () => {
        const previousState = {
            currentDifficulty: 3,
            endGame: true,
            userAnswers: ["one", "two"],
            currentUserScore: 50
        }

        expect(gamesReducer(previousState, setCurrentDifficulty({ currentDifficulty: 2 }))).toEqual({
            currentDifficulty: 2,
            endGame: false,
            userAnswers: [],
            currentUserScore: 0
        });
    })

    test('setCurrentWords should handle undefined value', () => {
        const previousState = {
            currentWords: ["first", "second"]
        }

        expect(gamesReducer(previousState, setCurrentWords(undefined))).toEqual({
            currentWords: []
        });
    })

    test('setCurrentWords should handle null value', () => {
        const previousState = {
            currentWords: ["first", "second"]
        }

        expect(gamesReducer(previousState, setCurrentWords(null))).toEqual({
            currentWords: []
        });
    })

    test('Should handle setCurrentWords to an existing state', () => {
        const previousState = {
            currentWords: ["first", "second"]
        }

        expect(gamesReducer(previousState, setCurrentWords({ currentWords: ["first", "second", "third", "fourth", "fifth"] }))).toEqual({
            currentWords: ["first", "second", "third", "fourth", "fifth"]
        });
    })

    test('Should handle setStartGame to an existing state', () => {
        const previousState = {
            startGame: false,
            userAnswers: [1, 1, 1, 1],
            currentUserScore: 220
        }

        expect(gamesReducer(previousState, setStartGame())).toEqual({
            startGame: true,
            userAnswers: [],
            currentUserScore: 0
        });
    })

    test('Should handle setEndGameFalse to an existing state', () => {
        const previousState = {
            endGame: true
        }

        expect(gamesReducer(previousState, setEndGameFalse())).toEqual({
            endGame: false
        });
    })

    test('setMatrix should handle undefined value', () => {
        const previousState = {
            matrix: ["f", "s", "t", "f", "f", "s", "s"]
        }

        expect(gamesReducer(previousState, setMatrix(undefined))).toEqual({
            matrix: []
        });
    })

    test('setMatrix should handle null value', () => {
        const previousState = {
            matrix: ["f", "s", "t", "f", "f", "s", "s"]
        }

        expect(gamesReducer(previousState, setMatrix(null))).toEqual({
            matrix: []
        });
    })

    test('Should handle setMatrix to an existing state', () => {
        const previousState = {
            matrix: ["f", "s", "t", "f", "f", "s", "s"]
        }

        expect(gamesReducer(previousState, setMatrix({ matrix: ["a", "b", "c", "d", "e", "f", "g"] }))).toEqual({
            matrix: ["a", "b", "c", "d", "e", "f", "g"]
        });
    })

    test('setCurrentUserScore should handle undefined value', () => {
        const previousState = {
            currentUserScore: 220
        }

        expect(gamesReducer(previousState, setCurrentUserScore(undefined))).toEqual({
            currentUserScore: 0
        });
    })

    test('setCurrentUserScore should handle null value', () => {
        const previousState = {
            currentUserScore: 220
        }

        expect(gamesReducer(previousState, setCurrentUserScore(null))).toEqual({
            currentUserScore: 0
        });
    })

    test('Should handle setCurrentUserScore to an existing state', () => {
        const previousState = {
            currentUserScore: 220
        }

        expect(gamesReducer(previousState, setCurrentUserScore({ currentUserScore: 244 }))).toEqual({
            currentUserScore: 244
        });
    })

    test('setUserAnswers should handle undefined value', () => {
        const previousState = {
            userAnswers: ["first", "second", "abcde"]
        }

        expect(gamesReducer(previousState, setUserAnswers(undefined))).toEqual({
            userAnswers: []
        });
    })

    test('setUserAnswers should handle null value', () => {
        const previousState = {
            userAnswers: ["first", "second", "abcde"]
        }

        expect(gamesReducer(previousState, setUserAnswers(null))).toEqual({
            userAnswers: []
        });
    })

    test('Should handle setUserAnswers to an existing state', () => {
        const previousState = {
            userAnswers: ["first", "second", "abcde"]
        }

        expect(gamesReducer(previousState, setUserAnswers({ userAnswers: ["banana", "apple", "boat"] }))).toEqual({
            userAnswers: ["banana", "apple", "boat"]
        });
    })

    test('setUserInput should handle undefined value', () => {
        const previousState = {
            userInput: "enterpreneu"
        }

        expect(gamesReducer(previousState, setUserInput(undefined))).toEqual({
            userInput: ""
        });
    })

    test('setUserInput should handle null value', () => {
        const previousState = {
            userInput: "enterpreneu"
        }

        expect(gamesReducer(previousState, setUserInput(null))).toEqual({
            userInput: ""
        });
    })

    test('Should handle setUserInput to an existing state', () => {
        const previousState = {
            userInput: "enterpreneu"
        }

        expect(gamesReducer(previousState, setUserInput({ userInput: "enterpreneur" }))).toEqual({
            userInput: "enterpreneur"
        });
    })

    test('setUserError should handle undefined value', () => {
        const previousState = {
            userError: true
        }

        expect(gamesReducer(previousState, setUserError(undefined))).toEqual({
            userError: false
        });
    })

    test('setUserError should handle null value', () => {
        const previousState = {
            userError: true
        }

        expect(gamesReducer(previousState, setUserError(null))).toEqual({
            userError: false
        });
    })

    test('Should handle setUserError to an existing state', () => {
        const previousState = {
            userError: true
        }

        expect(gamesReducer(previousState, setUserError({ userError: false }))).toEqual({
            userError: false
        });
    })

    test('Should handle setEndGameState to an existing state', () => {
        const previousState = {
            sentences: ["first", "second"],
            currentWords: ["banana", "boat", "greed"],
            startGame: true,
            endGame: false,
            matrix: ["a", "b", "c", "d"],
            userInput: "ban",
            userError: true,
            currentTask: "Apple",
            currentIndex: 4,
            checkSentence: true
        }

        expect(gamesReducer(previousState, setEndGameState())).toEqual({
            sentences: [],
            currentWords: [],
            startGame: false,
            endGame: true,
            matrix: [],
            userInput: "",
            userError: false,
            currentTask: "",
            currentIndex: 0,
            checkSentence: false
        });
    })

    test('setCurrentTask should handle undefined value', () => {
        const previousState = {
            currentTask: "Adjoin"
        }

        expect(gamesReducer(previousState, setCurrentTask(undefined))).toEqual({
            currentTask: ""
        });
    })

    test('setCurrentTask should handle null value', () => {
        const previousState = {
            currentTask: "Adjoin"
        }

        expect(gamesReducer(previousState, setCurrentTask(null))).toEqual({
            currentTask: ""
        });
    })

    test('Should handle setCurrentTask to an existing state', () => {
        const previousState = {
            currentTask: "Adjoin"
        }

        expect(gamesReducer(previousState, setCurrentTask({ currentTask: "Gleam" }))).toEqual({
            currentTask: "Gleam"
        });
    })

    test('Should handle setCurrentIndex to an existing state', () => {
        const previousState = {
            currentIndex: 3
        }

        expect(gamesReducer(previousState, setCurrentIndex())).toEqual({
            currentIndex: 4
        });
    })

    test('setCheckSentence should handle undefined value', () => {
        const previousState = {
            checkSentence: true
        }

        expect(gamesReducer(previousState, setCheckSentence(undefined))).toEqual({
            checkSentence: false
        });
    })

    test('setCheckSentence should handle null value', () => {
        const previousState = {
            checkSentence: true
        }

        expect(gamesReducer(previousState, setCheckSentence(null))).toEqual({
            checkSentence: false
        });
    })

    test('Should handle setCheckSentence to an existing state', () => {
        const previousState = {
            checkSentence: false
        }

        expect(gamesReducer(previousState, setCheckSentence({ checkSentence: true }))).toEqual({
            checkSentence: true
        });
    })

    test('setCurrentGameMode should handle undefined value', () => {
        const previousState = {
            currentGameMode: "selection",
            endGame: true,
            userAnswers: ["one", "two"],
            currentUserScore: 50
        }

        expect(gamesReducer(previousState, setCurrentGameMode(undefined))).toEqual({
            currentGameMode: "input",
            endGame: false,
            userAnswers: [],
            currentUserScore: 0
        });
    })

    test('setCurrentGameMode should handle null value', () => {
        const previousState = {
            currentGameMode: "selection",
            endGame: true,
            userAnswers: ["one", "two"],
            currentUserScore: 50
        }

        expect(gamesReducer(previousState, setCurrentGameMode(null))).toEqual({
            currentGameMode: "input",
            endGame: false,
            userAnswers: [],
            currentUserScore: 0
        });
    })

    test('Should handle setCurrentGameMode to an existing state', () => {
        const previousState = {
            currentGameMode: "input",
            endGame: true,
            userAnswers: ["one", "two"],
            currentUserScore: 50
        }

        expect(gamesReducer(previousState, setCurrentGameMode({ currentGameMode: "selection" }))).toEqual({
            currentGameMode: "selection",
            endGame: false,
            userAnswers: [],
            currentUserScore: 0
        });
    })

    test('setInitialState should return the initial state', () => {
        const previousState = {
            words: ["first", "second"],
            sentences: ["one", "two"],
            isLoading: true,
            currentWords: ["first", "second", "third"],
            startGame: true,
            endGame: true,
            matrix: ["A", "B", "C", "D"],
            currentUserScore: 150,
            userAnswers: ["three", "nine"],
            userInput: "Banana",
            userError: true,
            currentTask: "One two, three four",
            currentIndex: 5,
            checkSentence: false
        }

        expect(gamesReducer(previousState, setInitialState())).toEqual({
            words: [],
            sentences: [],
            isLoading: false,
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
            checkSentence: false
        });
    })
})