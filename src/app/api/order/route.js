import { NextResponse } from 'next/server'
import { dbConnect } from '@/lib/mongoDB'
import Order from '@/models/Order'
import OrderItem from '@/models/OrderItem'
import mongoose from 'mongoose';
import { updateOrderTotal } from '@/lib/cartHelper';
import { User } from '@/models/users';
import { Product } from '@/models/product';
import { Category } from '@/models/category';

export async function POST(req) {
    try {
        await dbConnect()

        const body = await req.json()
        const { userId, itemId, itemQty, itemPrice } = body;

        console.log("ADd to cart request body.. ", body, itemId, itemQty, itemPrice);

        /* check if user already has an order or not */
        const customerObjectId = new mongoose.Types.ObjectId(userId);
        let userOrder = await Order.findOne({ customerId: customerObjectId, status: 'P' });

        if (!userOrder) {
            userOrder = new Order({ customerId: customerObjectId })
            await userOrder.save()
        }

        const orderItems = {
            orderId: userOrder._id,
            productId: itemId,
            quantity: itemQty,
            price: itemPrice
        };

        const orderItem = new OrderItem(orderItems);
        await orderItem.save();

        await updateOrderTotal(userOrder._id);

        return NextResponse.json({ orderId: userOrder._id }, { status: 201 })
    } catch (error) {
        console.error('[ORDER_CREATE_ERROR]', error)
        return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
    }
}



export async function GET(req) {
    try {
        await dbConnect()

        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('userId');
        const status = searchParams.get('status');
        const orderNumber = searchParams.get('orderNumber');

        console.log("GET Pending cart request body ", userId, status, orderNumber);

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            throw new Error('Invalid customerId');
        }

        let userOrder;

        if (orderNumber && status) {
            userOrder = await Order.findOne({
                _id: new mongoose.Types.ObjectId(orderNumber),
                customerId: new mongoose.Types.ObjectId(userId),
                status
            }).populate('customerId');
        } else if (status) {
            userOrder = await Order.findOne({
                customerId: new mongoose.Types.ObjectId(userId),
                status
            }).populate('customerId');
        }

        if (userOrder) {

            const orderItemsRaw = await OrderItem.find({ orderId: userOrder._id }).populate({
                path: 'productId',
                populate: {
                    path: 'category',
                    model: 'Category'
                }
            });

            // renaming productId field to product
            const orderItems = orderItemsRaw.map(item => {
                const { productId: product, ...rest } = item.toObject();
                return {
                    ...rest,
                    product,
                };
            });
            const orderData = {
                ...userOrder.toObject(),
                customer: userOrder.customerId,
                items: orderItems
            };
            return NextResponse.json({ order: orderData }, { status: 200 })
        } else {
            return NextResponse.json({ order: {} }, { status: 200 })
        }

    } catch (error) {
        console.error('[ORDER_FETCH_ERROR]', error)
        return NextResponse.json({ error: 'Failed to fetch order' }, { status: 500 })
    }
}



export async function DELETE(req) {

    await dbConnect();

    const { orderId, itemId } = await req.json();

    try {
        const deletedItem = await await OrderItem.findByIdAndDelete(itemId);

        if (!deletedItem) {
            return NextResponse.json(
                { error: 'OrdreItem not found' },
                { status: 404 }
            );
        }

        await updateOrderTotal(orderId);

        return NextResponse.json({ orderItem: deletedItem }, { status: 200 });
    } catch (error) {
        console.error('Error deleting order item:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}




export async function PUT(request) {
    await dbConnect();

    const updateOrderInfo = await request.json();

    try {

        let updatedOrder;
        if (updateOrderInfo.action === 'UPDATE_SHIPPING_INFO') {

            updatedOrder = await Order.findByIdAndUpdate(
                updateOrderInfo.orderId,
                {
                    $set: {
                        phoneNumber: updateOrderInfo.phoneNumber,
                        name: updateOrderInfo.name,
                        shippingAddress: updateOrderInfo.shippingAddress
                    }
                },
                { new: true }
            );
        } else if (updateOrderInfo.action === 'UPDATE_PAYMENT_INFO') {
            updatedOrder = await Order.findByIdAndUpdate(
                updateOrderInfo.orderId,
                {
                    $set: {
                        paymentDetails: updateOrderInfo.paymentDetails,
                        status: updateOrderInfo.status
                    }
                },
                { new: true }
            );
        }

        if (!updatedOrder) {
            return NextResponse.json(
                { error: 'Order not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ order: updatedOrder }, { status: 200 });
    } catch (error) {
        console.error('Error updating Order:', error);
        return NextResponse.json(
            { error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
