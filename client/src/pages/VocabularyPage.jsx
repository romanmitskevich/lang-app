import { container } from "../utils/tailwind_classes.js";
import VocabularySort from "../components/vocabulary/VocabularySort";
import VocabularySearch from "../components/vocabulary/VocabularySearch";
import AdminPanel from "../components/admin/AdminPanel.jsx";
import VocabularyTopics from "../components/vocabulary/VocabularyTopics";
import VocabularyWords from "../components/vocabulary/VocabularyWords";
import { useSelector } from "react-redux";
import { useUserRoleSelector } from "../store/selectors/authorizationSelector.js";

const VocabularyPage = () => {
    const userRole = useSelector(useUserRoleSelector);

    return (
        <div className={`${container} min-h-screen gap-5 mb-24`}>
            {userRole === 1 && <AdminPanel />}
            <VocabularySort />
            <VocabularySearch />

            <div className="w-full min-h-full flex flex-col lg:flex-row items-center lg:items-start justify-between gap-5">
                <VocabularyTopics />
                <VocabularyWords />
            </div>
        </div >
    )
}

export default VocabularyPage;