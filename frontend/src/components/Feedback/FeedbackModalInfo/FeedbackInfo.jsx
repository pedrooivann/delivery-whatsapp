import { Trash } from 'lucide-react';
import { useState } from 'react';
import { Star } from 'lucide-react';

import './FeedbackModalInfo.css';

export default function FeedbackInfo({
    order,
    feedback,
    onClose,
    onCreate,
    onUpdate,
    onDelete
}) {
    const isDelivered = order.order_status === 'delivered';

    const [isEditing, setIsEditing] = useState(!feedback);

    const [rating, setRating] = useState(feedback?.rating || 0);
    const [reason, setReason] = useState(feedback?.reason || '');
    const [comment, setComment] = useState(feedback?.comment || '');

    const [loading, setLoading] = useState(false);

    async function handleSave() {
        if (isDelivered && rating < 1) {
            alert('Please select a rating.');
            return;
        }

        if (!isDelivered && !reason.trim()) {
            alert('Please enter a cancellation reason.');
            return;
        }

        const data = {
            orderId: Number(order.id),
            type: isDelivered ? 'review' : 'cancellation',
            ...(isDelivered ? { rating } : { reason: reason.trim() }),
            comment: comment.trim()
        };

        try {
            setLoading(true);

            if (feedback) {
                await onUpdate(feedback._id, data);
            } else {
                await onCreate(data);
            }

            onClose();
        } catch (e) {
            console.error(e);
            alert('Error saving feedback.');
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete() {
        if (!feedback) return;

        if (!window.confirm('Are you sure you want to delete this feedback?')) {
            return;
        }

        try {
            setLoading(true);
            await onDelete(feedback._id);
            onClose();
        } catch (e) {
            console.error(e);
            alert('Error deleting feedback.');
        } finally {
            setLoading(false);
        }
    }

    function handleCancel() {
        if (!feedback) {
            onClose();
            return;
        }

        setRating(feedback.rating || 0);
        setReason(feedback.reason || '');
        setComment(feedback.comment || '');

        setIsEditing(false);
    }

    return (
        <div className="feedback-info">

            <h2>
                {feedback
                    ? isEditing ? 'Edit Feedback' : 'Order Feedback'
                    : 'Add Feedback'
                }
            </h2>

            <div className="feedback-info-order">
                <strong>Order #{order.id}</strong>
                <span>{order.client_name}</span>

                <span className={`history-card-status ${order.order_status}`}>
                    {order.order_status.replaceAll('_', ' ')}
                </span>
            </div>

            {isDelivered ? (
                <div className="feedback-form">

                    <label>Customer Rating</label>

                    <div className="feedback-rating">
                        {[1, 2, 3, 4, 5].map(value => (
                            <button
                                key={value}
                                type="button"
                                disabled={!isEditing}
                                onClick={() => setRating(value)}
                                title={`${value} stars`}
                            >
                                <Star
                                    size={28}
                                    fill={value <= rating ? '#EAB308' : 'none'}
                                    color="#EAB308"
                                />
                            </button>
                        ))}
                    </div>

                    <label htmlFor="feedback-comment">
                        Comment
                    </label>

                    <textarea
                        className={`${isEditing? "general-input": "general-info-input"}`}
                        id="feedback-comment"
                        value={comment}
                        disabled={!isEditing}
                        onChange={e => setComment(e.target.value)}
                        placeholder="Write a comment..."
                    />

                </div>
            ) : (
                <div className="feedback-form">

                    <label htmlFor="feedback-reason">
                        Cancellation Reason
                    </label>

                    <input
                    
                        className={`${isEditing? "general-input": "general-info-input"}`}
                        id="feedback-reason"
                        type="text"
                        value={reason}
                        disabled={!isEditing}
                        onChange={e => setReason(e.target.value)}
                        placeholder="Enter cancellation reason..."
                    />

                    <label htmlFor="feedback-comment">
                        Comment
                    </label>

                    <textarea
                        className={`${isEditing? "general-input": "general-info-input"}`}
                        id="feedback-comment"
                        value={comment}
                        disabled={!isEditing}
                        onChange={e => setComment(e.target.value)}
                        placeholder="Write a comment..."
                    />

                </div>
            )}

            <div className="feedback-form-actions">

                {feedback && !isEditing && (
                    <>
                        <button
                            className='
                                general-trash-button 
                                feedback-delete-button'
                            type="button"
                            onClick={handleDelete}
                            disabled={loading}
                        >
                            <Trash className='
                                trash-icon 
                                feedback-delete-button-icon'/>

                        </button>

                        <button
                            className='general-button general-grey-button'
                            type="button"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit
                        </button>
                    </>
                )}

                {isEditing && (
                    <>
                        <button
                            className='general-button  general-grey-button'
                            type="button"
                            onClick={handleCancel}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            className='general-button general-save-button'
                            type="button"
                            onClick={handleSave}
                            disabled={loading}
                        >
                            {loading ? 'Saving...' : 'Save'}
                        </button>
                    </>
                )}


            </div>

        </div>
    );
}
