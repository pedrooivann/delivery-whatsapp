import Modal from "../../../Modal/Modal";
import OrderItemListInfo from "./OrderItemListInfo";

export default function OrderItemListInfoModal({
    onClose,
    item,
    products,
    onUpdateOrderItem
}) {

    console.log("MODAL - PRODUCTS:", products);
console.log("MODAL - UPDATE:", onUpdateOrderItem);
    return (
        <Modal onClose={onClose}>
            <OrderItemListInfo
                onUpdateOrderItem={onUpdateOrderItem}
                item={item}
                products={products}
            />
        </Modal>
    );
}