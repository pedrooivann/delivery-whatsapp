
import {
    getOrderFeedbacks,
    getOrderFeedback,
    createOrderFeedback,
    updateOrderFeedback,
    deleteOrderFeedback
} from '../services/orderFeedback.service.js';


export async function getOrderFeedbacksController(req, res) {
    try {
        const feedbacks = await getOrderFeedbacks();

        return res.status(200).json({ feedbacks });

    } catch (error) {
        return res.status(500).json({
            message: 'Erro ao buscar feedbacks.',
            error: error.message
        });
    }
}

export async function getOrderFeedbackController(req, res) {
    try {
        const { id } = req.params;

        const feedback = await getOrderFeedback(id);

        if (!feedback) {
            return res.status(404).json({
                message: 'Feedback não encontrado.'
            });
        }

        return res.status(200).json({ feedback });

    } catch (error) {
        return res.status(500).json({
            message: 'Erro ao buscar feedback.',
            error: error.message
        });
    }
}

export async function createOrderFeedbackController(req, res) {
    try {
        const feedback = await createOrderFeedback(req.body);

        return res.status(201).json({
            message: 'Feedback created Successfully.',
            feedback
        });

    } catch (e) {
        return res.status(400).json({
            message: 'Error on creating feedback.',
            error: e.message
        });
    }
}

export async function updateOrderFeedbackController(req, res) {
    try {
        const { id } = req.params;

        const feedback = await updateOrderFeedback(id, req.body);

        if (!feedback) {
            return res.status(404).json({
                message: 'Feedback not found'
            });
        }

        return res.status(200).json({
            message: 'Feedback updated Successfully.',
            feedback
        });

    } catch (e) {
        return res.status(400).json({
            message: 'Error on updating feedback .',
            error: e.message
        });
    }
}

export async function deleteOrderFeedbackController(req, res) {
    try {
        const { id } = req.params;

        const feedback = await deleteOrderFeedback(id);

        if (!feedback) {
            return res.status(404).json({
                message: 'Feedback not found.'
            });
        }

        return res.status(200).json({
            message: 'Feedback deleted Successfully.'
        });

    } catch (e) {
        return res.status(500).json({
            message: 'Error on deleting feedback .',
            error: e.message
        });
    }
}
