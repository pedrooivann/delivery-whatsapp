
import OrderHistory from '../models/OrderHistory.js';


export async function createOrderHistory(data) {
    return await OrderHistory.create(data);
}

export async function getOrderHistory() {
    return await OrderHistory.find().sort({ createdAt: -1 });
}

export async function getOrderHistoryByOrderId(orderId) {
    return await OrderHistory.find({ orderId: Number(orderId) })
        .sort({ createdAt: -1 });
}

export async function deleteOrderHistory(id) {
    return await OrderHistory.findByIdAndDelete(id);
}
