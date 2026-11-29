import Modal from "../../../Modal/Modal";
import OrderCardInfo from './OrderCardInfo.jsx'

function OrderCardInfoModal({onClose, items, order}){
    return(<>
        <Modal title={`Order ${order.client_name}`} onClose={onClose}>
            <OrderCardInfo
                order={order}
                items={items}
            />
        </Modal>

    </>)
}

export default OrderCardInfoModal;