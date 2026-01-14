import { useTranslation } from "react-i18next";
import AdminButton from "./AdminButton";

const AdminButtons = () => {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-10">
            <AdminButton value={t(`admin.actions.0`)} />
            <AdminButton value={t(`admin.actions.1`)} />
        </div>
    )
}

export default AdminButtons;