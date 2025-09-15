import { useSelector } from "react-redux";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { getConfirmedOrderDetailsByOrderId } from "@/lib/cartHelper";
import { useDispatch } from "react-redux";
import { getUserId } from "@/selectors/user.selector";
import { useState } from "react";
import Link from "next/link";

function OrderConfirmationDetails() {

    const [orderData, setOrderData] = useState();
    const params = useParams();
    const dispatch = useDispatch();

    console.log("order confirm page : order Id", params.id);
    const loggedInUserId = useSelector(getUserId);


    useEffect(() => {

        const getOrderDetails = async ()=>{
            const orderDetails = await getConfirmedOrderDetailsByOrderId(loggedInUserId, params.id, "C", dispatch);

            setOrderData(orderDetails.order);

        }


        if (loggedInUserId && params.id) {
            console.log("feching order details for confirmation page");
            getOrderDetails();
        }


    }, [])


    if (!loggedInUserId) {
        return;
    } else {


        return <>

            <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
                <div className="row mb-3 text-center">
                    <div className="">
                        <h1 className="mb-5">Order Confirmation Page</h1>
                        <h2 className="mb-5">Your order {params.id} is confirmed.</h2>
                        <div className="">
                            <div className="product-detail-container">
                                <div className="card h-100">

                                    <table className="table">
                                        <thead>

                                        </thead>
                                        <tbody>
                                            <tr>
                                                <th>
                                                    Shipping Details
                                                </th>
                                                <th>
                                                     Payment Details
                                                </th>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <table className="table table-bordered">
                                                        <tbody>
                                                            <tr>
                                                                <td>
                                                                    Name:
                                                                </td>
                                                                <td>
                                                                    {orderData?.name}
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>
                                                                    Shipping Address:
                                                                </td>
                                                                <td>
                                                                    {orderData?.shippingAddress}
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>
                                                                    Phone Number:
                                                                </td>
                                                                <td>
                                                                    {orderData?.phoneNumber}
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </td>



                                                <td>
                                                   

                                                    <table className="table table-bordered">
                                                        <tbody>
                                                            <tr>
                                                                <td>
                                                                    Payment Mode:
                                                                </td>
                                                                <td>
                                                                    {orderData?.paymentDetails}
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colSpan={2}>
                                                    <Link className="btn btn-primary" href={`/product-list`} > Continue Shopping </Link>

                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </>

    }
}
export default OrderConfirmationDetails;