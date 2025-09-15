import { validateFields } from "@/lib/userHelper";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { getUserId } from "@/selectors/user.selector";
import { getPendingCart } from "@/selectors/order.selector";
import { useRouter } from "next/navigation";
import { addPaymentInfoToCart } from "@/lib/cartHelper";

function CheckoutPaymentForm() {

    const [selectedValue, setSelectedValue] = useState("");
    const [message, setMessage] = useState();

    let userId = useSelector(getUserId);
    const cartData = useSelector(getPendingCart);
    const paymentTypes = ["Paypal", "Cash on Delivery", "Online Payment"];

    const dispatch = useDispatch();

    const router = useRouter();

    const userBasket = cartData?.order;

    console.log("user paymetn basket ", userBasket);

    const handleSubmit = async (event) => {
        event.preventDefault(); // stop page refresh

        console.log("user basket ::: ", userBasket._id);

        if (!validateFields(selectedValue)) {
            alert("Please select Payment mode");
            return;
        }


        const paymentInfo = {
            userId,
            paymentDetails : selectedValue,
            orderId: userBasket._id,
            status: "C",
            action: "UPDATE_PAYMENT_INFO"
        };

        try {
            await addPaymentInfoToCart(paymentInfo, dispatch);
        } catch (error) {
            console.log("Error updating shipping details", error.message);
            setMessage("Error updating shipping details");
            return;
        }

        router.push("/order-confirm/" + userBasket._id);

    }


    const onChange = (e) => {
        setSelectedValue(e.target.value);
    }


    if (userBasket === null || userBasket === undefined) {

        return;
    } else {

        return <>
            <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
                <div className="row mb-3 text-center">
                    <div className="col-sm-6">
                        <h1 className="mb-5">Payment Details</h1>
                    </div></div>
                {message && <div className="alert alert-info">{message}</div>}


                <form className='col-xxl-6' onSubmit={handleSubmit}>
                    <div className="row mb-3">


                        <label className="col-sm-4 col-form-label"></label>
                        <div className="col-sm-8">
                            {paymentTypes.map((paymentType, index) => (

                                <div key={index} className="form-check">
                                    <input className="form-check-input" type="radio" name="flexRadioDefault" value={paymentType} onChange={onChange} />
                                    <label className="form-check-label" for="flexRadioDefault1">
                                        {paymentType}
                                    </label>
                                </div>


                            ))}

                        </div>
                    </div>


                    <div className="row mb-3 text-center">
                        <div className="col-sm-8">
                            <input type='submit' className='btn btn-primary mt-2' value="Confirm Order" />
                        </div>
                    </div>

                </form>
            </div>
        </>
    }

}

export default CheckoutPaymentForm;