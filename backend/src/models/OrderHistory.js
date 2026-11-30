
import mongoose from 'mongoose';

const orderHistorySchema = new mongoose.Schema({

    orderId: {
        type: Number,
        required: true
    },

    eventType: {
        type: String,
        required: true,
        enum: [
            'new',
            'confirmed',
            'preparing',
            'ready',
            'out_for_delivery',
            'delivered',
            'canceled'
        ]
    },

    description: {
        type: String,
        trim: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

const OrderHistory = mongoose.model(
    'OrderHistory',
    orderHistorySchema
);

export default OrderHistory;