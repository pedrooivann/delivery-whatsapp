
import './OrderItemListInfoModal.css'
import { useState } from "react";

export default function OrderItemListInfo({item, products, onUpdateOrderItem }) {
    
    console.log("ITEM:", item);
    console.log("PRODUCTS:", products);
    console.log("ON UPDATE:", onUpdateOrderItem);

    const [selectedProduct, setSelectedProduct] = useState(
        products.find(product => Number(product.id) === item.id_product) || null
    );    
    const [amount, setAmount] = useState(item.amount);

    const [isEditing, setIsEditing] = useState(false)
    const [searchProduct, setSearchProduct] = useState(item.name);
    
    const [isProductSearchOpen, setIsProductSearchOpen] = useState(false);

    const filteredProducts = products.filter(item =>
        item.name.toLowerCase().includes(searchProduct.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchProduct.toLowerCase())
    );


    return (

        
        <>
        <div className="item-list-info-container">
            <div  className="product-search-container">
                <input
                    disabled={!isEditing}
                    className={`${isEditing? "general-input": "general-info-input"}`}
                    type="text"
                    placeholder="Search for products..."
                    value={searchProduct}
                    onClick={() => setIsProductSearchOpen(true)}
                    onChange={e => {
                        setSearchProduct(e.target.value);
                        setIsProductSearchOpen(true);
                        setSelectedProduct(null);
                    }}
                />

                {isProductSearchOpen && (
                    <div className="result-container">
                        {filteredProducts.map(item => (
                            <p
                                key={item.id}
                                onClick={() => {
                                    setSelectedProduct(item);
                                    setSearchProduct(item.name);
                                    setIsProductSearchOpen(false);
                                }}
                            >
                                {item.name} - {item.price}
                            </p>
                        ))}

                        {filteredProducts.length === 0 && (
                            <p>No products found.</p>
                        )}
                    </div>
                )}

            </div>

            <input
                disabled={!isEditing}
                className={`${isEditing? "general-input": "general-info-input"}`}
                
                type="number"
                min="1"
                step="1"
                placeholder="Amount..."
                value={amount}
                onChange={e => setAmount(e.target.value)}
                />
            


            <div className="buttons-container">
                
                {isEditing && <button
                    type="button"
                    onClick={() => {
                        setSelectedProduct(
                            products.find(product => product.id === item.id_product) || null
                        );
                        setSearchProduct(item.name);
                        setAmount(item.amount);
                        setIsProductSearchOpen(false);
                        setIsEditing(false);
                    }}
                    className="general-button general-grey-button client-cancel-button"
                >
                    Cancel
                </button>}
            
                {isEditing &&   <button
                    type="button"
                    className="general-button general-save-button client-save-button"
                    onClick={async () => {
                        if (!selectedProduct || Number(amount) <= 0) return;

                        await onUpdateOrderItem({
                            ...item,
                            id_product: selectedProduct.id,
                            name: selectedProduct.name,
                            description: selectedProduct.description,
                            unit_price: Number(selectedProduct.price),
                            amount: Number(amount)
                        });

                        setIsEditing(false);
                        setIsProductSearchOpen(false);
                    }}
                >
                    Save
                </button>}

                {!isEditing && <button 
                    type='button'
                    onClick={()=>{
                        setIsEditing(prev => !prev)}} 
                    className='
                    general-grey-button 
                    general-button
                    client-edit-button'>Edit</button>
                }

            </div>
        </div>
</>

);
}