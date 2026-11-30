import { Router } from 'express';

import {
    getOrderHistoryController,
    getOrderHistoryByOrderIdController,
    deleteOrderHistoryController
} from '../controllers/orderHistory.controller.js';

const router = Router();

router.get('/', getOrderHistoryController);
router.get('/order/:orderId', getOrderHistoryByOrderIdController);
router.delete('/:id', deleteOrderHistoryController);

export default router;