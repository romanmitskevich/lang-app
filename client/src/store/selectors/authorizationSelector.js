export const useAuthSelector = state => state.authorizationSlice;

export const useUsersSelector = state => state.authorizationSlice.users;

export const useIsAuthorizedSelector = state => state.authorizationSlice.isAuthorized;
export const useUserEmailSelector = state => state.authorizationSlice.user.email;
export const useUserScoreSelector = state => state.authorizationSlice.user.score;
export const useUsernameSelector = state => state.authorizationSlice.user.username;
export const useUserWordsSelector = state => state.authorizationSlice.user.words;
export const useUserRoleSelector = state => state.authorizationSlice.user.role;
export const useUserBannedSelector = state => state.authorizationSlice.user.banned;
export const useUserActivatedSelector = state => state.authorizationSlice.user.isActivated;

export const useAddRemoveWordsSelector = state => state.authorizationSlice.addRemoveWords;
export const useShowModalSelector = state => state.authorizationSlice.showModal;

export const useLoadingAuthSelector = state => state.authorizationSlice.isLoading;

export const useSiteLangSelector = state => state.authorizationSlice.user.siteLang;
export const useLearnLangSelector = state => state.authorizationSlice.user.learnLang;