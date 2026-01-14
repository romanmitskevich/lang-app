import { Routes, Route, useLocation } from "react-router-dom";
import { checkStatusRouthes, ROUTHES } from "./utils/constants";
import Header from "./components/header/Header";
import MainPage from "./pages/MainPage";
import VocabularyPage from "./pages/VocabularyPage";
import AuthorizationPage from "./pages/AuthorizationPage";
import RegistrationPage from "./pages/RegistrationPage";
import ProtectedRoute from "./components/ProtectedRoute";
import GamesPage from "./pages/GamesPage";
import FirstGamePage from "./pages/FirstGamePage";
import SecondGamePage from "./pages/SecondGamePage";
import ThirdGamePage from "./pages/ThirdGamePage";
import FourthGamePage from "./pages/FourthGamePage";
import RatingPage from "./pages/RatingPage";
import ProfilePage from "./pages/ProfilePage";
import { useDispatch, useSelector } from "react-redux";
import { gamesSlice } from "./store/slices/gamesSlice";
import { useEffect } from "react";
import { useUserEmailSelector } from "./store/selectors/authorizationSelector";
import { fetchGetUserStatus } from "./store/thunks/authThunks/fetchGetUserStatus";
import { vocabularySlice } from "./store/slices/vocabularySlice";

function App() {
    const dispatch = useDispatch();
    const location = useLocation();
    const userEmail = useSelector(useUserEmailSelector);

    const { setInitialState } = gamesSlice.actions;
    const { clearState } = vocabularySlice.actions;

    useEffect(() => {
        if (checkStatusRouthes.includes(location.pathname) && userEmail) {
            dispatch(fetchGetUserStatus({ email: userEmail }));
        }

        if (location.pathname !== ROUTHES.VOCABULARY) {
            dispatch(clearState());
        }

        dispatch(setInitialState());
    }, [dispatch, clearState, setInitialState, location.pathname, userEmail]);

    return (
        <>
            <Header />
            <Routes>
                <Route path={ROUTHES.MAIN_PAGE} element={<MainPage />} />
                <Route path={ROUTHES.VOCABULARY} element={<VocabularyPage />} />
                <Route path={ROUTHES.AUTHORIZATION} element={<AuthorizationPage />} />
                <Route path={ROUTHES.REGISTRATION} element={<RegistrationPage />} />
                <Route element={<ProtectedRoute />}>
                    <Route path={ROUTHES.GAMES} element={<GamesPage />} />
                    <Route path={ROUTHES.FIRST_GAME} element={<FirstGamePage />} />
                    <Route path={ROUTHES.SECOND_GAME} element={<SecondGamePage />} />
                    <Route path={ROUTHES.THIRD_GAME} element={<ThirdGamePage />} />
                    <Route path={ROUTHES.FOURTH_GAME} element={<FourthGamePage />} />
                    <Route path={ROUTHES.RATING} element={<RatingPage />} />
                    <Route path={ROUTHES.PROFILE} element={<ProfilePage />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;