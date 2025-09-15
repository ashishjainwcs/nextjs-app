import { addItemsToCart } from "@/lib/cartHelper";
import { useSelector } from "react-redux";
import { getUserId, isLoggedIn } from "@/selectors/user.selector";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

const BuyNow = ({ label, productId, price }) => {

    const loggedInUserId = useSelector(getUserId);
    const isUserLoggedIn = useSelector(isLoggedIn);
    const dispatch = useDispatch();
    const router = useRouter();
    const inputQty = 1;
    const addToCart = (productId) => {
        console.log("add to cart clicked....");

        const addToCartObject = {
            userId : loggedInUserId,
            itemId: productId,
            itemQty : 1,    
            itemPrice : price
        }

        /* addint to cart  */
        let orderData = addItemsToCart(addToCartObject, dispatch);
        router.push("/basket-details")
    }

    return (
        <>
            {isUserLoggedIn && (
                <>
                    <button className='btn btn-primary text-nowrap' onClick={() => addToCart(productId)}>
                        {label}
                    </button>
                </>
            )}
        </>
    );

}

export default BuyNow;