import Modal from "../../../Modal/Modal";
import OrderCardInfo from './OrderCardInfo.jsx'

function OrderCardInfoModal({
    onRefreshItems, 
    onClose, 
    items, 
    order,
    onUpdate,
    onDelete}){
    return(<>
        <Modal title={`Order ${order.client_name}`} onClose={onClose}>
            <OrderCardInfo
                onClose={onClose}
                onRefreshItems={onRefreshItems}
                onUpdate={onUpdate}
                onDelete={onDelete}
                order={order}
                items={items}
            />
        </Modal>

    </>)
}

export default OrderCardInfoModal;