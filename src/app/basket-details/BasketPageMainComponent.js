import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getUserId } from "@/selectors/user.selector";
import { getPendingCart } from "@/selectors/order.selector";
import Link from "next/link";
import RemoveCart from "../component/cart/RemoveCart";

function BasketPageMainComponent() {


    const cartData = useSelector(getPendingCart);
    const loggedInUserId = useSelector(getUserId);
    const router = useRouter();


    const basket = cartData?.order;
    console.log("current basket ", basket);

    useEffect(() => {

        if (basket === null || basket === undefined) {
            router.push('/');
        }
    })




    if (basket === null || basket === undefined) {

        return;
    } else {

        return <>

            <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
                <div className="row mb-3 text-center">
                    <div className="">
                        <h1 className="mb-5">Basket Page</h1>
                        <div className="">
                            <div className="product-detail-container">
                                <div className="card h-100">

                                    <table>
                                        <thead>

                                        </thead>
                                        <tbody>
                                            {basket?.items.map((item, index) => (
                                                <tr key={index} className="basket-product-list-row" >
                                                    <td >
                                                        <img src={item?.product.productImgSrc} className="card-img-top-basket" alt="..." />

                                                    </td>
                                                    <td>
                                                        <div className="card-body">
                                                            <h5 className="card-title">{item?.product?.productName}</h5>
                                                            <p className="card-text">Price    : {item?.product?.productPrice}</p>
                                                            <p className="card-text">Qty    : {item.quantity}</p>
                                                            <p className="card-text">Description :{item?.product?.productDescription}</p>
                                                            <p className="card-text">Category :{item?.product?.category?.categoryName}</p>
                                                        </div>
                                                        <div className="card-footer text-center">
                                                            {loggedInUserId !== "" ? <span>

                                                                <RemoveCart label={"Remove"} orderId={basket?._id} productId={item?._id}></RemoveCart>
                                                            </span> : <span>

                                                            </span>
                                                            }
                                                        </div>

                                                    </td>
                                                </tr>

                                            ))
                                            }
                                            <tr className="basket-product-list-row" >
                                                <td colSpan={2}>
                                                    <div className="card-body">
                                                        <p className="card-text ">Order Total    :  {basket?.totalAmount} </p>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr className="basket-product-list-row" >
                                                <td colSpan={2}>
                                                    <div className="card-body">
                                                              <Link className="btn btn-primary" href={`/checkout`} > Click to Checkout </Link>

                                                    </div>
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
export default BasketPageMainComponent;