import OrderItemListCard from '../../OrderItemListCard/OrderItemListCard';
import { useState } from 'react';
import { Trash } from 'lucide-react';
import './OrderCardInfoModal.css';

/*TESTE*/
import { useEffect, useRef } from 'react';
import { getProducts } from '../../../../services/productsService';
import { updateOrderItemAmountService, deleteOrderItemService } from '../../../../services/order-itemsService';
/*TESTE*/


function OrderCardInfoModal({
    order,
    items,
    onClose,
    onUpdate,
    onDelete
}) {

    /*TESTE*/
        const productSearchRef = useRef(null);

        const [isProductModalOpen, setIsProductModalOpen] = useState(false)
        const [products, setProducts] = useState([]);
        const [productList, setProductList] = useState([]);

        const [searchProduct, setSearchProduct] = useState('');
        const [selectedProduct, setSelectedProduct] = useState(null);
        const [productAmount, setProductAmount] = useState(1);
        const [isProductSearchOpen, setIsProductSearchOpen] = useState(false);

        useEffect(() => {
            setProductList(items.map(item => ({
                ...item,
                name: item.name ?? item.product_name,
                description: item.description ?? item.product_description
            })));
        }, [items]);


        useEffect(() => {
            function handleClickOutside(event) {
                if (
                    productSearchRef.current &&
                    !productSearchRef.current.contains(event.target)
                ) {
                    setIsProductSearchOpen(false);
                }
            }

            document.addEventListener("mousedown", handleClickOutside);

            return () => {
                document.removeEventListener("mousedown", handleClickOutside);
            };
        }, []);
        useEffect(() => {
            async function loadProducts() {
                try {
                    const data = await getProducts();
                    setProducts(data);
                } catch (error) {
                    console.error(error);
                }
            }

            loadProducts();
        }, []);

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchProduct.toLowerCase()) ||
            product.description.toLowerCase().includes(searchProduct.toLowerCase())
        );

        function handleInsertItemList() {
            if (!selectedProduct || productAmount <= 0) return;

            const newItem = {
                localItemID: crypto.randomUUID(),
                id_product: selectedProduct.id,
                name: selectedProduct.name,
                description: selectedProduct.description,
                amount: Number(productAmount),
                unit_price: Number(selectedProduct.price),
                isNew: true
            };

            setProductList(oldList => [...oldList, newItem]);

            setProductAmount(1);
            setSelectedProduct(null);
            setSearchProduct('');
        }

        function calcOrderTotal() {
            return productList.reduce((total, item) => {
                return total + Number(item.unit_price) * item.amount;
            }, 0);
        }

    /*TESTE*/



    const [isEditing, setIsEditing] = useState(false);

    const [address, setAddress] = useState(order.delivery_address || '');
    const [neighborhood, setNeighborhood] = useState(order.delivery_neighborhood || '');
    const [reference, setReference] = useState(order.delivery_reference || '');
    const [notes, setNotes] = useState(order.notes || '');
    const [status, setStatus] = useState(order.order_status);

    async function handleOrderSubmit(e) {
        e.preventDefault();

        await onUpdate(order.id, {
            delivery_address: address,
            delivery_neighborhood: neighborhood,
            delivery_reference: reference,
            notes,
            order_status: status
        });

        onClose();
    }

    function handleCancel() {
        setAddress(order.delivery_address || '');
        setNeighborhood(order.delivery_neighborhood || '');
        setReference(order.delivery_reference || '');
        setNotes(order.notes || '');
        setStatus(order.order_status);
        setIsEditing(false);
    }

    return (
            <div className="order-info-container">

                <form
                    id="order-update-form"
                    className="order-info-form"
                    onSubmit={handleOrderSubmit}
                >

                    <h2>Order #{order.id}</h2>

                    <h3>Client</h3>
                    <input
                        className="general-info-input"
                        
                        value={order.client_name}
                        disabled
                    />

                    <h3>Telephone</h3>
                    <input
                        className="general-info-input"
                        value={order.client_telephone}
                        disabled
                    />

                    <h3>Delivery address</h3>
                    <input
                        className={isEditing ? 'general-input' : 'general-info-input'}
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                        disabled={!isEditing}
                    />

                    <h3>Neighborhood</h3>
                    <input
                        className={isEditing ? 'general-input' : 'general-info-input'}
                        value={neighborhood}
                        onChange={e => setNeighborhood(e.target.value)}
                        disabled={!isEditing}
                    />

                    <h3>Reference</h3>
                    <input
                        className={isEditing ? 'general-input' : 'general-info-input'}
                        value={reference}
                        onChange={e => setReference(e.target.value)}
                        disabled={!isEditing}
                    />

                    <h3>Notes</h3>
                    <textarea
                        className={isEditing ? 'general-input' : 'general-info-input'}
                        value={notes}
                        onChange={e => setNotes(e.target.value)}
                        disabled={!isEditing}
                    />

                    <h3>Status</h3>
                    <select
                        className={isEditing ? 'general-select' : 'general-info-input'}
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                        disabled={!isEditing}
                    >
                        <option value="new">New</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="preparing">Preparing</option>
                        <option value="ready">Ready</option>
                        <option value="out_for_delivery">Out for delivery</option>
                        <option value="delivered">Delivered</option>
                        <option value="canceled">Canceled</option>
                    </select>

                    <h3>Order items</h3>

                    
                    <div className="order-cart-container" >

                        <div className="order-cart-header">

                            <div className="product-search-container">

                                <input
                                    disabled={!isEditing}
                                    type="text"
                                    placeholder="Search for products..."
                                    value={searchProduct}
                                    onClick={() => setIsProductSearchOpen(true)}
                                    onChange={e => {
                                        setSearchProduct(e.target.value);
                                        setIsProductSearchOpen(true);
                                        setSelectedProduct(null);
                                    }}
                                    className="general-input order-item-searchbar"
                                />

                                <div className="result-container" ref={productSearchRef}>

                                    {isProductSearchOpen &&
                                        filteredProducts.map(product => (
                                            <p
                                                key={product.id}
                                                onClick={() => {
                                                    setSelectedProduct(product);
                                                    setSearchProduct(product.name);
                                                    setIsProductSearchOpen(false);
                                                }}
                                            >
                                                {product.name} - {product.price}
                                            </p>
                                        ))
                                    }

                                    {isProductSearchOpen && filteredProducts.length === 0 && (
                                        <p>No products found.</p>
                                    )}

                                </div>

                            </div>

                            <input
                                placeholder="Amount..."
                                type="number"
                                min="1"
                                step="1"
                                value={productAmount}
                                onChange={e => setProductAmount(e.target.value)}
                                className="general-input order-item-amount-input"
                            />

                            <button
                                type="button"
                                onClick={handleInsertItemList}
                                className="general-button general-commit-button order-create-item-button"
                            >
                                Add
                            </button>

                        </div>

                        <div className="order-cart-list">

                            {productList.map((item) => (
                                <OrderItemListCard
                                    key={item.id ?? item.localItemID}
                                    item={item}
                                    setIsProductModalOpen={setIsProductModalOpen}
                                />
                            ))}

                        </div>

                        <div className="order-cart-footer">
                            <h3>
                                Total: {calcOrderTotal().toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL'
                                })}
                            </h3>
                        </div>

                    </div>


                </form>

                <div className="order-info-buttons">

                    {!isEditing && (
                        <>
                            <button
                                type="button"
                                className="general-trash-button"
                                onClick={() => onDelete(order.id)}
                            >
                                <Trash className='
                                trash-icon 
                                order-trash-icon' />
                            </button>

                            <button
                                type="button"
                                className="general-button general-grey-button"
                                onClick={() => setIsEditing(true)}
                            >
                                Edit
                            </button>
                        </>
                    )}

                    {isEditing && (
                        <>
                            <button
                                type="button"
                                className="general-button general-grey-button"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>

                            <button
                                form="order-update-form"
                                type="submit"
                                className="general-button general-save-button"
                            >
                                Save
                            </button>
                        </>
                    )}

                </div>

            </div>
    );
}

export default OrderCardInfoModal;
