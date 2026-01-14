import { createSlice } from "@reduxjs/toolkit";
import { fetchRegistrationUser } from "../thunks/authThunks/fetchRegistrationUser.js";
import { fetchAuthorizationUser } from "../thunks/authThunks/fetchAuthorizationUser.js";
import { fetchLogout } from "../thunks/authThunks/fetchLogout";
import { defaultUser, SLICES } from "../../utils/constants.js";
import { fetchSetScore } from "../thunks/authThunks/fetchSetScore.js";
import { fetchAddWordToPersonalVocabulary } from "../thunks/authThunks/fetchAddWordToPersonalVocabulary.js";
import { fetchRemoveWordFromPersonalVocabulary } from "../thunks/authThunks/fetchRemoveWordFromPersonalVocabulary.js";
import { fetchGetUsers } from "../thunks/authThunks/fetchGetUsers.js";
import { fetchBanUser } from "../thunks/authThunks/fetchBanUser.js";
import { fetchGetUserStatus } from "../thunks/authThunks/fetchGetUserStatus.js";
import { fetchSetSiteLang } from "../thunks/languageThunks/fetchSetSiteLang.js";
import { fetchSetLearnLang } from "../thunks/languageThunks/fetchSetLearnLang.js";

const initialState = {
    user: JSON.parse(localStorage.getItem("user")) || defaultUser,
    users: [],
    isAuthorized: localStorage.getItem("token") ? true : false,
    error: "",
    isLoading: false,
    addRemoveWords: [],
    showModal: [false, ""]
}

export const authorizationSlice = createSlice({
    name: SLICES.AUTHORIZATION,
    initialState,
    reducers: {
        setAddRemoveWords: (state, action) => {
            state.addRemoveWords = action?.payload?.words || [];
        },
        setShowModal: (state, action) => {
            state.showModal = action?.payload?.showModal || [false, ""];
        },
        setSiteLang: (state, action) => {
            state.user.siteLang = action?.payload?.siteLang;
        },
        setLearnLang: (state, action) => {
            state.user.learnLang = action?.payload?.learnLang;
        }
    },

    extraReducers(builder) {
        builder.addCase(fetchRegistrationUser.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchRegistrationUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action?.payload?.user;
            state.isAuthorized = true;
            localStorage.setItem("token", action?.payload?.accessToken);
            localStorage.setItem("user", JSON.stringify(action?.payload?.user));
            localStorage.setItem("siteLang", action?.payload?.user?.siteLang);
            localStorage.setItem("learnLang", action?.payload?.user?.learnLang);
            localStorage.removeItem("unAuthorized");
        });

        builder.addCase(fetchRegistrationUser.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchAuthorizationUser.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchAuthorizationUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action?.payload?.user;
            state.isAuthorized = true;
            localStorage.setItem("token", action?.payload?.accessToken);
            localStorage.setItem("user", JSON.stringify(action?.payload?.user));
            localStorage.setItem("siteLang", action?.payload?.user?.siteLang);
            localStorage.setItem("learnLang", action?.payload?.user?.learnLang);
            localStorage.removeItem("unAuthorized");
        });

        builder.addCase(fetchAuthorizationUser.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchLogout.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchLogout.fulfilled, (state) => {
            state.isLoading = false;
            state.user = defaultUser;
            state.isAuthorized = false;
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            localStorage.removeItem("unAuthorized");
            state.error = "";
        });

        builder.addCase(fetchLogout.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchSetScore.pending, (state) => {
            state.error = "";
        });

        builder.addCase(fetchSetScore.fulfilled, (state, action) => {
            state.user.score = action?.payload?.score;
            localStorage.setItem("user", JSON.stringify(state?.user));
        });

        builder.addCase(fetchSetScore.rejected, (state, action) => {
            state.error = action?.payload;
        });

        builder.addCase(fetchAddWordToPersonalVocabulary.pending, (state) => {
            state.error = "";
        });

        builder.addCase(fetchAddWordToPersonalVocabulary.fulfilled, (state, action) => {
            state.user.words = action?.payload?.words;
            localStorage.setItem("user", JSON.stringify(state?.user));
        });

        builder.addCase(fetchAddWordToPersonalVocabulary.rejected, (state, action) => {
            state.error = action?.payload;
        });

        builder.addCase(fetchRemoveWordFromPersonalVocabulary.pending, (state) => {
            state.error = "";
        });

        builder.addCase(fetchRemoveWordFromPersonalVocabulary.fulfilled, (state, action) => {
            state.user.words = action?.payload?.words;
            localStorage.setItem("user", JSON.stringify(state?.user));
        });

        builder.addCase(fetchRemoveWordFromPersonalVocabulary.rejected, (state, action) => {
            state.error = action?.payload;
        });

        builder.addCase(fetchGetUsers.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchGetUsers.fulfilled, (state, action) => {
            state.isLoading = false;
            state.users = action?.payload?.users;
        });

        builder.addCase(fetchGetUsers.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchBanUser.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchBanUser.fulfilled, (state) => {
            state.isLoading = false;
        });

        builder.addCase(fetchBanUser.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchGetUserStatus.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchGetUserStatus.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user.banned = action?.payload?.banned;
            state.user.isActivated = action?.payload?.isActivated;
        });

        builder.addCase(fetchGetUserStatus.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchSetSiteLang.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchSetSiteLang.fulfilled, (state) => {
            localStorage.setItem("user", JSON.stringify(state?.user));
            state.isLoading = false;
        });

        builder.addCase(fetchSetSiteLang.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });

        builder.addCase(fetchSetLearnLang.pending, (state) => {
            state.isLoading = true;
            state.error = "";
        });

        builder.addCase(fetchSetLearnLang.fulfilled, (state) => {
            localStorage.setItem("user", JSON.stringify(state?.user));
            state.isLoading = false;
        });

        builder.addCase(fetchSetLearnLang.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action?.payload;
        });
    }
})

export default authorizationSlice.reducer;