import { useTranslation } from "react-i18next";
import ReactDOM from 'react-dom';
import { modalElement } from "../../utils/constants";
import AddWordModal from './AddWordModal';
import BanUserModal from './BanUserModal';
import RemoveWordModal from './RemoveWordModal';

const AdminModal = ({ showModal, setShowModal, action, userEmail }) => {
    const { t } = useTranslation();
    const adminActions = t('admin.actions', { returnObjects: true });

    if (!showModal) return null;

    const onBackgroundClick = () => {
        setShowModal(false);
    }

    const onContentClick = (e) => {
        e.stopPropagation();
    }

    const getTitleForAdminModal = (action) => {
        switch (action) {
            case adminActions[0]: return t('admin.addModal.title');
            case adminActions[1]: return t('admin.removeModal.title');
            case adminActions[2]: return t('admin.banModal.titleBan');
            case adminActions[3]: return t('admin.banModal.titleUnban');
            default: return action;
        }
    }

    return ReactDOM.createPortal(
        <div onClick={onBackgroundClick} className="fixed top-0 left-0 z-10 w-full h-full flex items-center justify-center bg-black/50">
            <div onClick={onContentClick} className={`w-4/5 max-w-[720px] flex flex-col items-center gap-5 p-7 rounded-lg text-white border-2 border-blue-700 bg-white`}>
                <h3 className="text-center text-3xl text-black font-mono">{getTitleForAdminModal(action)}</h3>

                {action === adminActions[0] && <AddWordModal setShowModal={setShowModal} />}
                {action === adminActions[1] && <RemoveWordModal setShowModal={setShowModal} />}
                {(action === adminActions[2] || action === adminActions[3]) && <BanUserModal setShowModal={setShowModal} userEmail={userEmail} />}
            </div>
        </div>,
        modalElement
    )
}

export default AdminModal;