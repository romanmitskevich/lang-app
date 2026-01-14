import { NavLink } from "react-router-dom";
import { ROUTHES } from "../../utils/constants";
import { useIsAuthorizedSelector, useLoadingAuthSelector, useUsernameSelector, useUserScoreSelector } from "../../store/selectors/authorizationSelector";
import { useDispatch, useSelector } from "react-redux";
import { navLinkStyle } from "../../utils/tailwind_classes.js";
import { useBurgerSelector } from "../../store/selectors/commonSelector";
import { commonSlice } from "../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import SiteLanguage from "../language/SiteLanguage";
import Theme from "./Theme";

const NavBar = () => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const isAuthorized = useSelector(useIsAuthorizedSelector);
    const username = useSelector(useUsernameSelector);
    const userScore = useSelector(useUserScoreSelector);
    const isLoading = useSelector(useLoadingAuthSelector);
    const burgerIsOpen = useSelector(useBurgerSelector);

    const { setBurger } = commonSlice.actions;

    const onClick = () => {
        if (burgerIsOpen) {
            dispatch(setBurger());
        }
    }

    const navbarView = burgerIsOpen ? `absolute top-0 right-0 z-10 min-w-56 flex flex-col p-12 pt-20 border-l-2 border-b-2 border-gray-400 dark:border-blue-200/50 rounded-lg bg-gray-200 dark:bg-[#171836]` : `hidden lg:flex`;
    const pointerEvents = isLoading ? "pointer-events-none" : "pointer-events-auto";

    return (
        <nav className={`${navbarView} lg:items-center justify-between gap-5 text-2xl ${pointerEvents}`}>
            <NavLink to={ROUTHES.MAIN_PAGE} onClick={onClick} className={navLinkStyle}>{t("nav.main")}</NavLink>
            <NavLink to={ROUTHES.VOCABULARY} onClick={onClick} className={navLinkStyle}>{t("nav.vocabulary")}</NavLink>
            <NavLink to={ROUTHES.GAMES} onClick={onClick} className={navLinkStyle}>{t("nav.games")}</NavLink>
            <NavLink to={ROUTHES.RATING} onClick={onClick} className={navLinkStyle}>{t("nav.rating")}</NavLink>

            <SiteLanguage />
            <Theme />

            <NavLink to={ROUTHES.PROFILE} onClick={onClick} className={isAuthorized ? `flex items-center gap-2 text-xl text-gray-700 dark:text-blue-300 ${navLinkStyle}` : "hidden"}>
                <span>
                    <p className="max-w-32 overflow-hidden text-ellipsis">{username}</p>
                    <span className="max-w-32 flex items-center justify-end gap-0.5">
                        {userScore}
                        <span className="bg-score bg-contain bg-center bg-no-repeat w-4 h-4"></span>
                    </span>
                </span>
                <span className="bg-profile bg-contain bg-center bg-no-repeat w-10 h-10"></span>
            </NavLink>
            <NavLink to={ROUTHES.AUTHORIZATION} onClick={onClick} className={isAuthorized ? "hidden" : `block font-medium text-gray-700 dark:text-blue-300 ${navLinkStyle}}`}>{t("nav.login")}</NavLink>
        </nav>
    )
}

export default NavBar;