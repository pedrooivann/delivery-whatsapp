import API_URL from "./api";


export async function getOrderHistory() {
    const response = await fetch(`${API_URL}/order-history`);

    if (!response.ok) {
        throw new Error("Error fetching order history.");
    }

    return await response.json();
}

export async function getOrderHistoryByOrderId(orderId) {
    const response = await fetch(
        `${API_URL}/order-history/order/${orderId}`
    );

    if (!response.ok) {
        throw new Error("Error fetching order history.");
    }

    return await response.json();
}

export async function deleteOrderHistory(id) {
    const response = await fetch(`${API_URL}/order-history/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Error deleting order history.");
    }

    return await response.json();
}
