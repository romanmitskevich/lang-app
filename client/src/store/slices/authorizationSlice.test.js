import { defaultUser } from "../../utils/constants";
import authorizationReducer, { authorizationSlice } from "./authorizationSlice";

const { setAddRemoveWords, setShowModal, setSiteLang, setLearnLang } = authorizationSlice.actions;

describe("authorizationReducer", () => {
    test('Should return the initial state', () => {
        expect(authorizationReducer(undefined, { type: undefined })).toEqual({
            user: JSON.parse(localStorage.getItem("user")) || defaultUser,
            users: [],
            isAuthorized: localStorage.getItem("token") ? true : false,
            error: "",
            isLoading: false,
            addRemoveWords: [],
            showModal: [false, ""]
        });
    })

    test('Should handle setAddRemoveWords to an initial state', () => {
        const initialState = {
            addRemoveWords: []
        }

        expect(authorizationReducer(initialState, setAddRemoveWords({ words: ["first", "second"] }))).toEqual({
            addRemoveWords: ["first", "second"]
        });
    })

    test('setAddRemoveWords should handle undefined value', () => {
        const initialState = {
            addRemoveWords: []
        }

        expect(authorizationReducer(initialState, setAddRemoveWords(undefined))).toEqual({
            addRemoveWords: []
        });
    })

    test('setAddRemoveWords should handle null value', () => {
        const initialState = {
            addRemoveWords: []
        }

        expect(authorizationReducer(initialState, setAddRemoveWords(null))).toEqual({
            addRemoveWords: []
        });
    })

    test('Should handle setAddRemoveWords to an existing state', () => {
        const previousState = {
            addRemoveWords: ["first", "second"]
        }

        expect(authorizationReducer(previousState, setAddRemoveWords({ words: ["first", "second", "third", "fourth"] }))).toEqual({
            addRemoveWords: ["first", "second", "third", "fourth"]
        });
    })

    test('setShowModal should handle undefined value', () => {
        const initialState = {
            showModal: [true, "add"]
        }

        expect(authorizationReducer(initialState, setShowModal(undefined))).toEqual({
            showModal: [false, ""]
        });
    })

    test('setShowModal should handle null value', () => {
        const initialState = {
            showModal: [true, "remove"]
        }

        expect(authorizationReducer(initialState, setShowModal(null))).toEqual({
            showModal: [false, ""]
        });
    })

    test('Should handle setShowModal to an existing state', () => {
        const previousState = {
            showModal: [true, "add"]
        }

        expect(authorizationReducer(previousState, setShowModal({ showModal: [false, ""] }))).toEqual({
            showModal: [false, ""]
        });
    })

    test('Should handle setSiteLang to an existing state', () => {
        const previousState = {
            user: {
                siteLang: "de"
            }
        }

        expect(authorizationReducer(previousState, setSiteLang({ siteLang: "ru" }))).toEqual({
            user: {
                siteLang: "ru"
            }
        });
    })

    test('Should handle setLearnLang to an existing state', () => {
        const previousState = {
            user: {
                learnLang: "en"
            }
        }

        expect(authorizationReducer(previousState, setLearnLang({ learnLang: "pl" }))).toEqual({
            user: {
                learnLang: "pl"
            }
        });
    })
})