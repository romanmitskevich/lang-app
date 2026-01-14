import { useTranslation } from "react-i18next";

const BannedUserMessage = () => {
    const { t } = useTranslation();

    return (
        <p className="text-center text-2xl text-gray-800 dark:text-orange-200 font-mono">{t("games.bannedMessage")}</p>
    )
}

export default BannedUserMessage;