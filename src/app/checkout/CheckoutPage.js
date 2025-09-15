import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { validateFields } from "@/lib/userHelper";
import { getUserId } from "@/selectors/user.selector";
import { getPendingCart } from "@/selectors/order.selector";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { addShippingInfoToCart } from "@/lib/cartHelper";

function CheckoutPage() {

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState();

    let userId = useSelector(getUserId);
    const cartData = useSelector(getPendingCart);

    const userBasket = cartData?.order;

    const dispatch = useDispatch();

    const router = useRouter();


    console.log("userBasket befire adding ", userBasket);

    const handleSubmit = async (event) => {
        event.preventDefault(); // stop page refresh

        const name = event.target.elements.name.value;
        const shippingAddress = event.target.elements.shippingAddress.value;
        const phoneNumber = event.target.elements.phoneNumber.value;

        let errorFound = 'false';
        const newErrors = {};

        if (!validateFields(name)) {
            newErrors.name = "Please enter name";
            errorFound = 'true';
        }
        if (!validateFields(shippingAddress)) {
            newErrors.shippingAddress = "Please enter address";
            errorFound = 'true';
        }
        if (!validateFields(phoneNumber)) {
            newErrors.phoneNumber = "Please enter phone number";
            errorFound = 'true';
        }

        if (errorFound === "true") {
            setErrors(newErrors);
            return;
        } else {
            setErrors({});
        }

        console.log("userBasket befire adding ", userBasket);

        const shippingInfo = {
            userId,
            name,
            shippingAddress,
            phoneNumber,
            orderId: userBasket._id,
            action: "UPDATE_SHIPPING_INFO"
        };

        try {
            await addShippingInfoToCart(shippingInfo, dispatch);
        } catch (error) {
            console.log("Error updating shipping details", error.message);
            setMessage("Error updating shipping details");
            return;
        }

        router.push("/checkout-payment");

    }


    if (userBasket === null || userBasket === undefined || userBasket.items === null || userBasket.items === undefined
        || userBasket.items.length === 0) {

        return;
    } else {

        return <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
            <div className="row mb-3 text-center">
                <div className="col-sm-6">
                    <h1 className="mb-5">Shipping Details</h1>
                </div></div>
            {message && <div className="alert alert-info">{message}</div>}

            <form className='col-xxl-6' onSubmit={handleSubmit}>
                <div className="row mb-3 text-center">
                    <label className="col-sm-4 col-form-label">Name : </label>
                    <div className="col-sm-8">
                        <input className='form-control' type='text' placeholder='Enter Full Name' name='name' defaultValue={userBasket?.name} />
                        {errors.name && (<div className="text-danger text-start">{errors.name}</div>)}
                    </div>
                </div>

                <div className="row mb-3 text-center">
                    <label className="col-sm-4 col-form-label">Address</label>
                    <div className="col-sm-8">
                        <input className='form-control' type='text' placeholder='Enter Address' name='shippingAddress' defaultValue={userBasket?.shippingAddress} />
                        {errors.shippingAddress && (<div className="text-danger text-start">{errors.shippingAddress}</div>)}
                    </div>
                </div>

                <div className="row mb-3 text-center">
                    <label className="col-sm-4 col-form-label">Phone Number</label>
                    <div className="col-sm-8">
                        <input className='form-control' type='text' placeholder='Enter Phone number' name='phoneNumber' defaultValue={userBasket?.phoneNumber} />
                        {errors.phoneNumber && (<div className="text-danger text-start">{errors.phoneNumber}</div>)}
                    </div>
                </div>


                <div className="row mb-3 text-center">
                    <div className="col-sm-8">
                        <input type='submit' className='btn btn-primary mt-2' value="Proceed to Payment" />
                    </div>
                </div>

            </form>
        </div>
    }
}
export default CheckoutPage;