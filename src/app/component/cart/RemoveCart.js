import { deleteItemsFromCart } from "@/lib/cartHelper";
import { useSelector } from "react-redux";
import { getUserId } from "@/selectors/user.selector";
import { useDispatch } from "react-redux";

const RemoveCart = ({ label, orderId, productId }) => {

    const dispatch = useDispatch();
    const loggedInUserId = useSelector(getUserId);
    
    const removeFromCart = (orderId, productId) => {
        console.log("remove cart clicked....");

        deleteItemsFromCart(orderId, productId, loggedInUserId, dispatch);

        return;
    }

    return <>

        <button type="button" className="btn btn-primary" onClick={() => removeFromCart(orderId, productId)} >{label}</button>

    </>


}

export default RemoveCart;