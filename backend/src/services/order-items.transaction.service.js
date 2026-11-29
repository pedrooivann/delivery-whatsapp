
import { getProduct } from "./product.service.js";

import {
    updateOrderItem,
    createOrderItem,
    deleteOrderItem
} from "./order-items.service.js";

import { calculateTotal } from "./order.service.js";
import pool from "../database/database.js";


export async function createOrderItemsTransaction(id_orders, items) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const order = await client.query(
            `SELECT id FROM orders WHERE id = $1`,
            [id_orders]
        );

        if (order.rowCount === 0) {
            throw new Error("OrderNotFound");
        }

        const createdItems = [];

        for (const item of items) {
            const { id_product, amount } = item;

            const product = await getProduct(client, id_product);

            if (!product) {
                throw new Error("ProductNotFound");
            }

            const createdOrderItem = await createOrderItem(
                client,
                id_orders,
                id_product,
                amount
            );

            if (!createdOrderItem) {
                throw new Error("OrderItemNotCreated");
            }

            createdItems.push(createdOrderItem);
        }

        const updatedOrder = await calculateTotal(client, id_orders);

        await client.query("COMMIT");

        return {
            items: createdItems,
            total: updatedOrder.total_value
        };

    } catch (e) {
        try {
            await client.query("ROLLBACK");
        } catch (rollbackError) {
            console.error("Rollback failed", rollbackError);
        }

        throw e;

    } finally {
        client.release();
    }
}


export async function deleteOrderItemTransaction(id, id_orders) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const deletedOrderItem = await deleteOrderItem(
            client,
            id,
            id_orders
        );

        if (!deletedOrderItem) {
            throw new Error("ItemNotFound");
        }

        const updatedTotal = await calculateTotal(
            client,
            deletedOrderItem.id_orders
        );

        await client.query("COMMIT");

        return {
            item: deletedOrderItem,
            total: updatedTotal
        };

    } catch (e) {
        try {
            await client.query("ROLLBACK");
        } catch (rollbackError) {
            console.error("The Rollback failed", rollbackError);
        }

        throw e;

    } finally {
        client.release();
    }
}


export async function updateOrderItemTransaction(
    id,
    id_orders,
    id_product,
    amount
) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const updatedItem = await updateOrderItem(
            client,
            id,
            id_orders,
            id_product,
            amount
        );

        if (!updatedItem) {
            throw new Error("ItemOrProductNotFound");
        }

        const updatedTotal = await calculateTotal(
            client,
            updatedItem.id_orders
        );

        await client.query("COMMIT");

        return {
            item: updatedItem,
            total: updatedTotal
        };

    } catch (e) {
        try {
            await client.query("ROLLBACK");
        } catch (rollbackError) {
            console.error("Rollback failed", rollbackError);
        }

        throw e;

    } finally {
        client.release();
    }
}
