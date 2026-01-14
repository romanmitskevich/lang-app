import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { fetchBanUser } from "../../store/thunks/authThunks/fetchBanUser";
import { fetchGetUsers } from "../../store/thunks/authThunks/fetchGetUsers";
import { blueButton, orangeButton, transition } from "../../utils/tailwind_classes";

const BanUserModal = ({ setShowModal, userEmail }) => {
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const onBanUser = async () => {
        await dispatch(fetchBanUser({ email: userEmail }));
        await dispatch(fetchGetUsers());
        setShowModal(false);
    }

    const onUndo = () => {
        setShowModal(false);
    }

    return (
        <div className="w-full flex items-center justify-center gap-5 sm:gap-20">
            <button onClick={onBanUser} className={`w-40 h-10 ${orangeButton} ${transition}`}>{t("admin.banModal.true")}</button>
            <button onClick={onUndo} className={`w-40 h-10 ${blueButton} dark:hover:text-black ${transition}`}>{t("admin.banModal.false")}</button>
        </div>
    )
}

export default BanUserModal;