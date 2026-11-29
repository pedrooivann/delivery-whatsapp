import { Router } from "express";
import {
    getOrderController,
    getOrdersController,
    createOrderController,
    deleteOrderController,
    updateOrderController
} from "../controllers/order.controller.js";

const router = Router();

router.get("/", getOrdersController);
router.get("/:id", getOrderController);
router.post("/", createOrderController);
router.delete("/:id", deleteOrderController);
router.patch("/:id", updateOrderController);

export default router;