import ReactDOM from 'react-dom';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useShowModalSelector } from '../store/selectors/authorizationSelector';
import { modalElement } from '../utils/constants';
import { transparentButton, transition } from '../utils/tailwind_classes';

const Modal = ({ onUndo }) => {
    const { t } = useTranslation();

    const showModal = useSelector(useShowModalSelector);
    if (!showModal[0]) return null;

    const action = showModal[1] === "add" ? t("vocabulary.modal.addTitle") : t("vocabulary.modal.removeTitle");

    return ReactDOM.createPortal(
        <div className={`fixed bottom-12 right-6 md:right-14 w-4/5 sm:w-auto flex items-center gap-5 p-2 sm:p-3 rounded-lg text-white border-2 border-blue-200/50 bg-gradient-to-r from-blue-900 via-[#31326e] to-[#171836] animate-bounce`}>
            <div className="w-9 h-9 bg-info bg-contain bg-center bg-no-repeat"></div>
            <div className="flex flex-col items-center gap-3">
                <p className="text-xl font-medium font-mono text-gray-200">{action}</p>
                <button onClick={onUndo} className={`px-3 ${transparentButton} text-gray-100 border-gray-100 hover:border-gray-600 dark:border-blue-300/80 dark:text-blue-300/80 dark:hover:bg-blue-300/80 ${transition}`}>{t("vocabulary.modal.undo")}</button>
            </div>
        </div>,
        modalElement
    )
}

export default Modal;