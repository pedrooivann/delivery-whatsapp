import { useState } from 'react';
import { Eye } from 'lucide-react';
import OrderItemListInfoModal from './OrderItemListInfoModal/OrderItemListInfoModal';
import './OrderItemListCard.css';

function OrderItemListCard({item, products, canEdit, onUpdateOrderItem }) {

    console.log("CARD - PRODUCTS:", products);
    console.log("CARD - UPDATE:", onUpdateOrderItem);

    const [isProductModalOpen, setIsProductModalOpen] = useState(false);

    return (
        <>
            <div className="order-item-list-card">
                <div className="order-item-list-card-content">
                    <p className="order-item-p-name">{item.name}</p>

                    <p className="order-item-p-price">
                        {Number(item.unit_price).toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD"
                        })}
                    </p>

                    <p className="order-item-p-description">
                        {item.description}
                    </p>

                    <p>Amount: {item.amount}</p>

                    <p>
                        Sub: {(item.amount * item.unit_price).toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD"
                        })}
                    </p>
                </div>

                
                    <button
                        type="button"
                        className="see-order-item-button"
                        onClick={() => setIsProductModalOpen(true)}
                    >
                        <Eye className="see-order-item-button-icon" />
                    </button>
                
            </div>

            {isProductModalOpen && (
                <OrderItemListInfoModal
                    onUpdateOrderItem={onUpdateOrderItem}
                    item={item} /*Item Selecionado*/
                    products={products} /*Todos produtos para searchbar*/
                    onClose={() => setIsProductModalOpen(false)}
                />
            )}
        </>
    );
}

export default OrderItemListCard;