
import OrderFeedback from '../models/OrderFeedback.js';
import pool from '../database/database.js';

export async function getOrderFeedbacks() {
    return await OrderFeedback.find().sort({ createdAt: -1 });
}

export async function getOrderFeedback(id) {
    return await OrderFeedback.findById(id);
}

async function validateOrder(orderId, type) {
    const result = await pool.query(
        'SELECT id, order_status FROM orders WHERE id = $1',
        [orderId]
    );

    if (result.rows.length === 0) {
        throw new Error('Order not found.');
    }

    const order = result.rows[0];

    if (type === 'review' && order.order_status !== 'delivered') {
        throw new Error('Only delivered orders can be reviewed.');
    }

    if (type === 'cancellation' && order.order_status !== 'canceled') {
        throw new Error('Only canceled orders can receive cancellation feedback.');
    }

    return order;
}

export async function createOrderFeedback(data) {

    await validateOrder(data.orderId, data.type);

    if (data.type === 'review') {
        if (data.rating == null || data.reason) {
            throw new Error('A review requires a rating and cannot have a cancellation reason.');
        }
    }

    if (data.type === 'cancellation') {
        if (!data.reason || data.rating != null) {
            throw new Error('A cancellation requires a reason and cannot have a rating.');
        }
    }

    return await OrderFeedback.create(data);
}

export async function updateOrderFeedback(id, data) {

    const existingFeedback = await OrderFeedback.findById(id);

    if (!existingFeedback) {
        return null;
    }

    const updatedData = {
        ...existingFeedback.toObject(),
        ...data
    };

    await validateOrder(updatedData.orderId, updatedData.type);

    if (updatedData.type === 'review') {
        if (updatedData.rating == null || updatedData.reason) {
            throw new Error('A review requires a rating and cannot have a cancellation reason.');
        }
    }

    if (updatedData.type === 'cancellation') {
        if (!updatedData.reason || updatedData.rating != null) {
            throw new Error('A cancellation requires a reason and cannot have a rating.');
        }
    }

    return await OrderFeedback.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    );
}

export async function deleteOrderFeedback(id) {
    return await OrderFeedback.findByIdAndDelete(id);
}
