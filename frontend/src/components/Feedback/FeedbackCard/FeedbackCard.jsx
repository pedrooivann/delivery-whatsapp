
import { useState } from 'react';
import { Star } from 'lucide-react';

import FeedbackModalInfo from '../FeedbackModalInfo/FeedbackModalInfo.jsx';

import './FeedbackCard.css';

export default function FeedbackCard({
    order,
    feedback,
    finalDate,
    onCreate,
    onUpdate,
    onDelete
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const formattedDate = finalDate
        ? new Date(finalDate).toLocaleString('pt-BR')
        : 'Date unavailable';

    const feedbackText = feedback?.type === 'cancellation'
        ? feedback.reason
        : feedback?.comment;

    return (
        <>
            <div className="feedback-card">

                <strong className="feedback-card-id">
                    #{order.id}
                </strong>

                <span className="feedback-card-name">
                    {order.client_name}
                </span>

                <span className={`history-card-status ${order.order_status}`}>
                    {order.order_status.replaceAll('_', ' ')}
                </span>

                {feedback?.type === 'review' && (
                    <div className="feedback-card-stars">
                        {[1, 2, 3, 4, 5].map(value => (
                            <Star
                                key={value}
                                size={15}
                                fill={value <= feedback.rating ? '#EAB308' : 'none'}
                                color="#EAB308"
                            />
                        ))}
                    </div>
                )}

                {feedbackText && (
                    <span className="feedback-card-comment" title={feedbackText}>
                        {feedbackText}
                    </span>
                )}

                <span className="feedback-card-date">
                    {formattedDate}
                </span>

                <button
                    type="button"
                    className="feedback-card-button"
                    onClick={() => setIsModalOpen(true)}
                >
                    {feedback ? 'View' : 'Add'}
                </button>

            </div>

            {isModalOpen && (
                <FeedbackModalInfo
                    onClose={() => setIsModalOpen(false)}
                    order={order}
                    feedback={feedback}
                    onCreate={onCreate}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                />
            )}
        </>
    );
}
