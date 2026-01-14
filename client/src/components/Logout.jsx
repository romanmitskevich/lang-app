import { fetchLogout } from "../store/thunks/authThunks/fetchLogout";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { ROUTHES, THUNKS } from "../utils/constants";
import { orangeButton, transition } from "../utils/tailwind_classes";
import { useLoadingAuthSelector } from "../store/selectors/authorizationSelector";
import Loader from "./Loader";
import { useTranslation } from "react-i18next";

const Logout = () => {
    const { t } = useTranslation();

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const isLoading = useSelector(useLoadingAuthSelector);

    const onClick = async () => {
        const response = await dispatch(fetchLogout());
        if (response.type !== `${THUNKS.LOGOUT}/rejected`) {
            navigate(ROUTHES.MAIN_PAGE);
        }

        return <Navigate to={ROUTHES.MAIN_PAGE} />;
    }

    return (
        isLoading ? <Loader position={"w-full"} /> :
            <button onClick={onClick} className={`w-80 h-14 ${orangeButton} ${transition}`}>{t('profile.logout')}</button>
    )
}

export default Logout;