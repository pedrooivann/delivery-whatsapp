
import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import FeedbackCard from "../../components/Feedback/FeedbackCard/FeedbackCard.jsx";
import HistoryCard from "../../components/History/HistoryCard/HistoryCard.jsx";

import { useState, useEffect } from "react";
import { Search, X, Plus, ChevronUp, ChevronDown } from "lucide-react";

import { getOrders } from "../../services/orderService.js";

import {
    getOrderFeedbacks,
    createOrderFeedback,
    updateOrderFeedback,
    deleteOrderFeedback
} from "../../services/feedbackService.js";

import {
    getOrderHistory,
    deleteOrderHistory
} from "../../services/historyService.js";

import './History.css';
import '../content-section.css';

function History() {
    const [orders, setOrders] = useState([]);
    const [history, setHistory] = useState([]);
    const [feedbacks, setFeedbacks] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [feedbackSearch, setFeedbackSearch] = useState("");
    const [showAddFeedback, setShowAddFeedback] = useState(false);

    async function loadFeedbacks() {
        try {
            const data = await getOrderFeedbacks();
            setFeedbacks(data.feedbacks);
        } catch (e) {
            console.error(e);
        }
    }

    async function loadOrders() {
        try {
            const data = await getOrders();
            setOrders(data.orders);
        } catch (e) {
            console.error(e);
        }
    }

    async function loadHistory() {
        try {
            const data = await getOrderHistory();
            setHistory(data.history);
        } catch (e) {
            console.error(e);
        }
    }

    useEffect(() => {
        loadOrders();
        loadHistory();
        loadFeedbacks();
    }, []);

    async function handleDeleteHistory(id) {
        try {
            await deleteOrderHistory(id);

            setHistory(prev =>
                prev.filter(event => event._id !== id)
            );
        } catch (e) {
            console.error(e);
        }
    }

    async function handleCreateFeedback(data) {
        try {
            const response = await createOrderFeedback(data);
            const newFeedback = response.feedback ?? response;

            setFeedbacks(prev => [...prev, newFeedback]);

            return newFeedback;
        } catch (e) {
            console.error(e);
            throw e;
        }
    }

    async function handleUpdateFeedback(id, data) {
        try {
            const response = await updateOrderFeedback(id, data);
            const updatedFeedback = response.feedback ?? response;

            setFeedbacks(prev =>
                prev.map(feedback =>
                    feedback._id === id ? updatedFeedback : feedback
                )
            );
        } catch (e) {
            console.error(e);
        }
    }

    async function handleDeleteFeedback(id) {
        try {
            await deleteOrderFeedback(id);

            setFeedbacks(prev =>
                prev.filter(feedback => feedback._id !== id)
            );
        } catch (e) {
            console.error(e);
        }
    }

    const filteredHistory = [...history]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .filter(event => {
            const order = orders.find(
                order => Number(order.id) === Number(event.orderId)
            );

            const search = searchTerm.toLowerCase().trim();

            return (
                String(event.orderId).includes(search) ||
                (order?.client_name || "").toLowerCase().includes(search) ||
                String(order?.client_telephone || "").includes(search) ||
                event.eventType.toLowerCase().replaceAll('_', ' ').includes(search)
            );
        });

    const feedbackOrders = orders
        .filter(order =>
            ['delivered', 'canceled'].includes(order.order_status)
        )
        .sort((a, b) => b.id - a.id);

    // Pedidos que ainda não possuem feedback
    const pendingFeedbackOrders = feedbackOrders.filter(order =>
        !feedbacks.some(
            feedback => Number(feedback.orderId) === Number(order.id)
        )
    );

    // Busca nos pedidos pendentes
    const filteredPendingOrders = pendingFeedbackOrders.filter(order => {
        const search = feedbackSearch.toLowerCase().trim();

        return (
            String(order.id).includes(search) ||
            (order.client_name || "").toLowerCase().includes(search) ||
            String(order.client_telephone || "").includes(search)
        );
    });

    // Feedbacks já cadastrados
    const registeredFeedbackOrders = feedbackOrders.filter(order =>
        feedbacks.some(
            feedback => Number(feedback.orderId) === Number(order.id)
        )
    );

    function getOrderFinalDate(order) {
        const finalEvent = history
            .filter(event =>
                Number(event.orderId) === Number(order.id) &&
                event.eventType === order.order_status
            )
            .sort((a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt)
            )[0];

        return finalEvent?.createdAt;
    }

    return (
        <div className="outer-layout">
            <Header />

            <div className="layout">
                <Sidebar />

                <section className="content-section ">

                    {/* HISTORY */}
                    <div className="history-general-container">
                        <h2 className="container-title">History</h2>

                        <div className="history-searchbar general-input">
                            <Search size={19} />

                            <input
                                type="text"
                                placeholder="Search by order, client, telephone or status..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />

                            {searchTerm && (
                                <button
                                    type="button"
                                    onClick={() => setSearchTerm("")}
                                    title="Clear search"
                                >
                                    <X size={17} />
                                </button>
                            )}
                        </div>

                        <div className="history-content">
                            {filteredHistory.length > 0 ? (
                                filteredHistory.map(event => {
                                    const order = orders.find(
                                        order => Number(order.id) === Number(event.orderId)
                                    );

                                    return (
                                        <HistoryCard
                                            key={event._id}
                                            onDelete={() => handleDeleteHistory(event._id)}
                                            orderId={event.orderId}
                                            clientName={order?.client_name}
                                            eventType={event.eventType}
                                            createdAt={event.createdAt}
                                        />
                                    );
                                })
                            ) : (
                                <p className="history-empty">
                                    No history records found.
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="feedback-general-container">

                        <div className="feedback-header">
                            <h2 className="container-title">Order Feedback</h2>

                            <span className="feedback-count">
                                {feedbacks.length} registered
                            </span>
                        </div>

                        <div className="feedback-content">
                            {registeredFeedbackOrders.length > 0 ? (
                                registeredFeedbackOrders.map(order => {
                                    const feedback = feedbacks.find(
                                        item => Number(item.orderId) === Number(order.id)
                                    );

                                    return (
                                        <FeedbackCard
                                            key={order.id}
                                            finalDate={getOrderFinalDate(order)}
                                            order={order}
                                            feedback={feedback}
                                            onCreate={handleCreateFeedback}
                                            onUpdate={handleUpdateFeedback}
                                            onDelete={handleDeleteFeedback}
                                        />
                                    );
                                })
                            ) : (
                                <p className="history-empty">
                                    No feedback registered yet.
                                </p>
                            )}
                        </div>

                        {/* ADICIONAR FEEDBACK */}
                        <div className="feedback-add-section">

                            <div className="feedback-add-header">
                                <div>
                                    <h3>Add feedback</h3>
                                    <p>
                                        Find a delivered or canceled order without feedback.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className={`feedback-add-toggle ${showAddFeedback ? 'active' : ''}`}
                                    onClick={() => setShowAddFeedback(prev => !prev)}
                                >
                                    {showAddFeedback ? (
                                        <>
                                            <X size={17} />
                                            Close
                                        </>
                                    ) : (
                                        <>
                                            <Plus size={17} />
                                            Add Feedback
                                        </>
                                    )}
                                </button>
                            </div>

                            {showAddFeedback && (
                                <div className="feedback-add-content">

                                    <div className="feedback-searchbar general-input">
                                        <Search size={19} />

                                        <input
                                            type="text"
                                            placeholder="Search by order, client or telephone..."
                                            value={feedbackSearch}
                                            onChange={e => setFeedbackSearch(e.target.value)}
                                        />

                                        {feedbackSearch && (
                                            <button
                                                type="button"
                                                onClick={() => setFeedbackSearch("")}
                                                title="Clear search"
                                            >
                                                <X size={17} />
                                            </button>
                                        )}
                                    </div>

                                    <div className="feedback-pending-list">
                                        {filteredPendingOrders.length > 0 ? (
                                            filteredPendingOrders.map(order => (
                                                <FeedbackCard
                                                    key={order.id}
                                                    order={order}
                                                    feedback={undefined}
                                                    finalDate={getOrderFinalDate(order)}
                                                    onCreate={handleCreateFeedback}
                                                    onUpdate={handleUpdateFeedback}
                                                    onDelete={handleDeleteFeedback}
                                                />
                                            ))
                                        ) : (
                                            <p className="history-empty">
                                                No pending orders found.
                                            </p>
                                        )}
                                    </div>

                                </div>
                            )}
                        </div>

                    </div>

                </section>
            </div>
        </div>
    );
}

export default History;
