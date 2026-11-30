
import mongoose from 'mongoose';

const orderFeedbackSchema = new mongoose.Schema({

    orderId: {
        type: Number,
        required: true,
        unique: true
    },

    type: {
        type: String,
        required: true,
        enum: ['review', 'cancellation']
    },

    rating: {
        type: Number,
        min: 1,
        max: 5
    },

    reason: {
        type: String,
        trim: true
    },

    comment: {
        type: String,
        trim: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    },


});

const OrderFeedback = mongoose.model(
    'OrderFeedback',
    orderFeedbackSchema
);

export default OrderFeedback;
