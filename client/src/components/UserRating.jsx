import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useUserBannedSelector, useUserEmailSelector, useUserRoleSelector } from "../store/selectors/authorizationSelector";
import { getRatingStyle } from "../utils/tailwind_classes";
import AdminButton from "./admin/AdminButton";

const UserRating = ({ currentUser, index }) => {
    const { t } = useTranslation();
    const adminActions = t('admin.actions', { returnObjects: true });

    const userEmail = useSelector(useUserEmailSelector);
    const bannedUser = useSelector(useUserBannedSelector);
    const userRole = useSelector(useUserRoleSelector);

    const textStyle = getRatingStyle(index);
    const emailStyle = userEmail === currentUser?.email ? "bg-gray-600/30 dark:bg-blue-300/20" : "";
    const valueContent = currentUser?.banned ? adminActions[3] : adminActions[2];
    const checkUser = currentUser?.username !== t('rating.username') && userRole === 1 && currentUser?.email !== userEmail;
    const divStyle = userRole === 1 ? "" : "justify-between";

    return (
        <div className={`w-full min-h-16 flex items-center ${divStyle} gap-5 sm:gap-8 text-xl font-mono rounded-xl ${emailStyle}`}>
            <p className={`w-1/12 ${textStyle}`}>{index}</p>
            <p className={`w-5/12 md:w-4/12 lg:w-6/12 overflow-hidden text-ellipsis ${textStyle}`}>{currentUser?.username} {(userEmail === currentUser?.email && bannedUser) && "(забанен)"}</p>
            <p className={`w-2/12 ${textStyle}`}>{currentUser?.score}</p>
            {checkUser && <AdminButton value={valueContent} userEmail={currentUser?.email} />}
        </div>
    )
}

export default UserRating;