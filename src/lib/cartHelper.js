import { createAxiosInstance } from "./axiosServer";
import { updatePendingCart } from "@/reducers/order.reducer";
import OrderItem from "@/models/OrderItem";
import Order from "@/models/Order";

export async function addItemsToCart(addToCartObject, dispatch, token = null) {
    try {

        const axios = createAxiosInstance(token);
        const response = await axios.post('/api/order', addToCartObject);
        console.log('Order created:', response.data);

        const orderResponse = await getPendingCartAndUpdateState(addToCartObject.userId, "P", dispatch);

        return orderResponse;

    } catch (error) {
        console.error('Order creation failed:', error);
        throw error;
    }
}


export async function getPendingCartAndUpdateState(userId, status, dispatch, token = null) {
    try {
        const axios = createAxiosInstance(token);
        const response = await axios.get('/api/order', {
            params: { userId, status }
        });
        console.log('Order created:', response.data);

        const orderJson = JSON.parse(JSON.stringify(response.data));
        dispatch(updatePendingCart(orderJson));

        return orderJson;
    } catch (error) {
        console.error('Order creation failed:', error);
        throw error;
    }
}



export async function updateOrderTotal(orderId) {

    const orderItems = await OrderItem.find({ orderId });


    const totalAmount = orderItems.reduce((sum, item) => {
        return sum + (item.quantity * item.price);
    }, 0);

    if (orderItems.length === 0) {
        await Order.findByIdAndUpdate(orderId, { totalAmount: 0 });
    } else {
        await Order.findByIdAndUpdate(orderId, { totalAmount });
    }
    return totalAmount;
}


export async function deleteItemsFromCart(orderId, itemId, userId, dispatch, token = null) {
    try {

        const axios = createAxiosInstance(token);

        console.log("DELETE ORDER ITEM REQ params",orderId, itemId);
        const response = await axios.delete(`/api/order`, { data: {orderId, itemId} });
        console.log("delete OrderItem api response : ", response);

        getPendingCartAndUpdateState(userId, "P", dispatch);

    } catch (error) {
        console.error('delete Order Item failed:', error);
        throw error;
    }
}



export async function addShippingInfoToCart(shippingInfo, dispatch, token = null) {
    try {

        const axios = createAxiosInstance(token);

        console.log("UPDATE ORDER SHIPPING REQ params",shippingInfo);
        const response = await axios.put(`/api/order`, shippingInfo );
        console.log("Update Order - shipping info api response : ", response);

        getPendingCartAndUpdateState(shippingInfo.userId, "P", dispatch);

    } catch (error) {
        console.error('update shipping info api failed:', error);
        throw error;
    }
}


export async function addPaymentInfoToCart(paymentInfo, dispatch, token = null) {
    try {

        const axios = createAxiosInstance(token);

        console.log("UPDATE ORDER PAYMENT REQ params",paymentInfo);
        const response = await axios.put(`/api/order`, paymentInfo );
        console.log("Update Order - payment info api response : ", response);

        getPendingCartAndUpdateState(paymentInfo.userId, "P", dispatch);

    } catch (error) {
        console.error('Update payment details api failed:', error);
        throw error;
    }
}


export async function getConfirmedOrderDetailsByOrderId(userId, orderNumber, status, dispatch, token = null) {
    try {
        console.log("Order details params ",userId, orderNumber, status);
        const axios = createAxiosInstance(token);
        const response = await axios.get('/api/order', {
            params: { userId, orderNumber, status }
        });
        console.log('Order details:', response.data);

        const orderJson = JSON.parse(JSON.stringify(response.data));

        return orderJson;
    } catch (error) {
        console.error('Order creation failed:', error);
        throw error;
    }
}
