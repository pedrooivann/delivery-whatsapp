import { Trash } from 'lucide-react';
import './HistoryCard.css';

export default function HistoryCard({
    orderId,
    clientName,
    eventType,
    createdAt,
    onDelete
}) {
    return (
        <div className="history-card">

            <strong className='order-id-style'>#{orderId}</strong>

            <span className="history-card-client">
                {clientName || 'Unknown client'}
            </span>

            <span className={`history-card-status ${eventType}`}>
                {eventType.replaceAll('_', ' ')}
            </span>

            <span className="history-card-date">
                {new Date(createdAt).toLocaleString('pt-BR')}
            </span>

            <button

                className="history-card-delete general-trash-button"
                onClick={onDelete}
                title="Delete event"
            >
                <Trash className='
                trash-icon
                '/>
            </button>

        </div>
    );
}