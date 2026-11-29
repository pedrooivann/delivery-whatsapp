import { Router } from "express";

import {
    getOrderItemController,
    getOrderItemsController,
    createOrderItemsController,
    deleteOrderItemController,
    updateOrderItemController
} from "../controllers/order-items.controller.js";

const router = Router({ mergeParams: true });

router.get("/", getOrderItemsController);
router.get("/:id", getOrderItemController);
router.post("/", createOrderItemsController);
router.patch("/:id", updateOrderItemController);
router.delete("/:id", deleteOrderItemController);

export default router;