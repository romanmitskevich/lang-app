import { useTranslation } from "react-i18next";
import AdminButtons from "./AdminButtons";

const AdminPanel = () => {
    const { t } = useTranslation();

    return (
        <div className="w-full flex flex-col lg:flex-row items-center gap-5 lg:gap-9">
            <p className="text-center text-3xl font-medium font-mono text-gray-600 dark:text-blue-300">{t("vocabulary.editTitle")}</p>
            <AdminButtons />
        </div>
    )
}

export default AdminPanel;