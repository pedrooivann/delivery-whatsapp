import { Router } from 'express';

import {
    getOrderFeedbacksController,
    getOrderFeedbackController,
    createOrderFeedbackController,
    updateOrderFeedbackController,
    deleteOrderFeedbackController
} from '../controllers/orderFeedback.controller.js';

const router = Router();

router.get('/', getOrderFeedbacksController);
router.get('/:id', getOrderFeedbackController);
router.post('/', createOrderFeedbackController);
router.patch('/:id', updateOrderFeedbackController);
router.delete('/:id', deleteOrderFeedbackController);

export default router;