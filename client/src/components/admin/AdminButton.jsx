import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getBanIconStyle, orangeButton, transition, transparentButton } from "../../utils/tailwind_classes";
import AdminModal from "./AdminModal";

const AdminButton = ({ value, userEmail }) => {
    const { t } = useTranslation();
    const adminActions = t('admin.actions', { returnObjects: true });

    const [showModal, setShowModal] = useState(false);

    const onClick = (e) => {
        setShowModal([true, e.target.value]);
    }

    const getStyle = () => {
        if (value === adminActions[0] || value === adminActions[1]) {
            return `w-56 h-10 p-1 ${transparentButton} ${transition}`;
        } else if (value === adminActions[2]) {
            return `min-w-36 min-h-10 px-2 ${transparentButton} ${transition} max-[767px]:hidden`;
        } else if (value === adminActions[3]) {
            return `min-w-36 min-h-10 px-2 ${orangeButton} ${transition} max-[767px]:hidden`;
        }
    }

    const iconStyle = getBanIconStyle(value, adminActions);

    return (
        <>
            <button onClick={onClick} value={value} className={getStyle()}>{value}</button>
            <button onClick={onClick} value={value} className={`${iconStyle}`}></button>
            <AdminModal showModal={showModal[0]} setShowModal={setShowModal} action={showModal[1]} userEmail={userEmail} />
        </>
    )
}

export default AdminButton;