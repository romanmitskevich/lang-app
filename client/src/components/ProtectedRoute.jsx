import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { ROUTHES } from "../utils/constants.js";
import { useIsAuthorizedSelector } from "../store/selectors/authorizationSelector.js";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchLogout } from "../store/thunks/authThunks/fetchLogout.js";

const ProtectedRoute = () => {
    const isAuthorized = useSelector(useIsAuthorizedSelector);
    const dispatch = useDispatch();

    useEffect(() => {
        if (localStorage.getItem("unAuthorized")) {
            dispatch(fetchLogout());
        }
    }, [dispatch]);

    if (!isAuthorized) {
        return <Navigate to={ROUTHES.AUTHORIZATION} />;
    }

    return <Outlet />;
}

export default ProtectedRoute;