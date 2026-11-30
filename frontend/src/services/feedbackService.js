import API_URL from "./api";

export async function getOrderFeedbacks() {
    const response = await fetch(`${API_URL}/order-feedback`);

    if (!response.ok) {
        throw new Error("Error fetching order feedbacks.");
    }

    return await response.json();
}

export async function getOrderFeedback(id) {
    const response = await fetch(`${API_URL}/order-feedback/${id}`);

    if (!response.ok) {
        throw new Error("Error fetching order feedback.");
    }

    return await response.json();
}

export async function createOrderFeedback(data) {
    const response = await fetch(`${API_URL}/order-feedback`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Error creating order feedback.");
    }

    return await response.json();
}

export async function updateOrderFeedback(id, data) {
    const response = await fetch(`${API_URL}/order-feedback/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Error updating order feedback.");
    }

    return await response.json();
}

export async function deleteOrderFeedback(id) {
    const response = await fetch(`${API_URL}/order-feedback/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Error deleting order feedback.");
    }

    return await response.json();
}