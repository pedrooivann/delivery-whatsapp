import { useEffect, useState } from 'react';
import './OrderCard.css'
import { getOrderItemsService } from '../../../services/order-itemsService';
import OrderCardInfoModal from './OrderCardInfoModal/OrderCardInfoModal';

function OrderCard ({order, onUpdate, onDelete}){

    const [items, setItems] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)



    async function loadItems() {
        try {
            const data = await getOrderItemsService(order.id);
            
            setItems(data);
        } catch (e) {
            console.error(e);
        }
    }

    useEffect(() => {
        loadItems();
    }, [order.id]);


    

    return(
        <>
        
        {isModalOpen && <OrderCardInfoModal 
            onDelete={onDelete}
            onUpdate={onUpdate}
            onClose={()=>setIsModalOpen(false)}
            order={order}
            items={items}
            onRefreshItems={loadItems}/>}
        
        <div className="order-container">
            <div className='order-card-info'>
                
                <h4>{order.client_name}<br></br>{order.client_telephone}</h4>

                <div className='order-card-items'>
                    {items.length === 0 ? (
                        <p>No items registered.</p>
                    ) : (
                        items.map(item => (
                            <p key={item.id}>
                                {item.product_name} - 
                                x{item.amount}
                            </p>
                        ))
                    )}
                </div>
            </div>
            <button className='
            general-button 
            general-commit-button
            open-order-card-button'
            onClick={()=>setIsModalOpen(true)}>Open Order</button>
        </div>
    </>
    )
};

export default OrderCard;