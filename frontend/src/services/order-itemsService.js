import API_URL from "./api";

export async function getOrderItemService(id_order, id) {
    const response = await fetch(
        `${API_URL}/orders/${id_order}/item/${id}`
    );

    if (!response.ok) {
        throw new Error("Couldn't get Order Item");
    }

    return await response.json();
}

export async function getOrderItemsService(id_order) {
    const response = await fetch(
        `${API_URL}/orders/${id_order}/items`
    );

    if (!response.ok) {
        throw new Error("Couldn't get Order Items");
    }

    return await response.json();
}

export async function createOrderItemsService(id_order, items) {
    const response = await fetch(
        `${API_URL}/orders/${id_order}/items`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(items)
        }
    );

    if (!response.ok) {
        throw new Error("Couldn't create Order Items");
    }

    return await response.json();
}

export async function updateOrderItemService(id_order, id, updatedItem) {
    const response = await fetch(
        `${API_URL}/orders/${id_order}/items/${id}`,
        {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id_product: updatedItem.id_product,
                amount: updatedItem.amount
            })
        }
    );

    if (!response.ok) {
        throw new Error("Couldn't update Order Item");
    }

    return await response.json();
}

export async function deleteOrderItemService(id_order, id) {
    const response = await fetch(
        `${API_URL}/orders/${id_order}/items/${id}`,
        {
            method: "DELETE"
        }
    );

    if (!response.ok) {
        throw new Error("Error deleting order item");
    }

    return await response.json();
}