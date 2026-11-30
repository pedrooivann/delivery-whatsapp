
import FeedbackInfo from "./FeedbackInfo";
import Modal from "../../Modal/Modal.jsx";

import './FeedbackModalInfo.css';

export default function FeedbackModalInfo({
    onClose,
    order,
    feedback,
    onCreate,
    onUpdate,
    onDelete
}) {
    return (
        <Modal onClose={onClose}>
            <FeedbackInfo
                order={order}
                feedback={feedback}
                onClose={onClose}
                onCreate={onCreate}
                onUpdate={onUpdate}
                onDelete={onDelete}
            />
        </Modal>
    );
}
