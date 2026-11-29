import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import OrderSearchBar from "../../components/Orders/OrderSearchBar/OrderSearchBar";
import OrderList from "../../components/Orders/OrderList/OrderList.jsx"

import {
    getOrders,
    createOrder,
    deleteOrder,
    updateOrder
} from './../../services/orderService.js';


import { useState, useEffect } from "react";


function Orders (){


    const [orders, setOrders] = useState([]);


    useEffect(()=>{
        async function loadOrders (){
            try {
                const data = await getOrders()
                setOrders(data.orders)
            } catch (e) {
                console.error(e)
            }
        }
        loadOrders()
    }, [])

    async function handleCreateOrder(
        id_client,
        order_origin,
        delivery_address,
        payment_method,
        notes,
        delivery_neighborhood,
        delivery_reference){
        try {
            const newOrder = await createOrder(
                id_client,
                order_origin,
                delivery_address,
                payment_method,
                notes,
                delivery_neighborhood,
                delivery_reference
            )

            setOrders((prev)=>[...prev, newOrder.order]);
            return newOrder.order;

        } catch (e) {
            console.error(e)
            throw e;
        }
    }

    async function handleDeleteOrder (id) {
        try {
            await deleteOrder(id)
            setOrders((prev)=>prev.filter((order)=> order.id !== id));

        } catch (e) {
            console.log(e)
        }
    }


    async function handleUpdateOrder(id, updatedData) {
        try {
            const data = await updateOrder(id, updatedData);

            setOrders(prev =>
                prev.map(order =>
                    order.id === id ? data.order : order
                )
            );

            return data.order;

        } catch (error) {
            console.error(error);
            throw error;
        }
    }


    return (
        <>  
            <div className="outer-layout">
                <Header/>

                    <div className="layout">
                        <Sidebar/>

                        <div className="content-section">
                            <OrderSearchBar 
                                onCreateOrder={handleCreateOrder}/>

                        <hr className="content-section-main-hr"/>

                        <OrderList
                            orders={orders}
                            onUpdate={handleUpdateOrder}
                            onDelete={handleDeleteOrder}
                            />

                        </div>
                </div>
        
            </div>
        </>

    );
}

export default Orders;