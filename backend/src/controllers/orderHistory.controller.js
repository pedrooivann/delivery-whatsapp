
import {
    getOrderHistory,
    getOrderHistoryByOrderId,
    deleteOrderHistory
} from '../services/orderHistory.service.js';

export async function getOrderHistoryController(req, res) {
    try {
        const history = await getOrderHistory();

        return res.status(200).json({ history });

    } catch (e) {
        return res.status(500).json({
            message: 'Error on searching for history.',
            error: e.message
        });
    }
}

export async function getOrderHistoryByOrderIdController(req, res) {
    try {
        const { orderId } = req.params;

        const history = await getOrderHistoryByOrderId(orderId);

        return res.status(200).json({ history });

    } catch (e) {
        return res.status(500).json({
            message: "Error on trying to find order's history",
            error: e.message
        });
    }
}

export async function deleteOrderHistoryController(req, res) {
    try {
        const { id } = req.params;

        const history = await deleteOrderHistory(id);

        if (!history) {
            return res.status(404).json({
                message: 'History entry not found.'
            });
        }

        return res.status(200).json({
            message: 'History entry deleted Successfully.'
        });

    } catch (e) {
        return res.status(500).json({
            message: 'Error on deleting history entry.',
            error: e.message
        });
    }
}
