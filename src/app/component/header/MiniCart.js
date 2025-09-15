import Image from "next/image";
import styles from "./../../page.module.css";
import { getPendingCart } from "@/selectors/order.selector";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { getPendingCartAndUpdateState } from "@/lib/cartHelper";
import { isLoggedIn, getUserId } from "@/selectors/user.selector";
import { useDispatch } from "react-redux";
import Link from "next/link";
import React from "react";


const MiniCart = () => {

  const cartData = useSelector(getPendingCart);
  const isLoggedInUser = useSelector(isLoggedIn);
  const userId = useSelector(getUserId);
  const dispatch = useDispatch();

  const pendingOrder = cartData?.order;

  console.log("Mini cart component : cart data: ", cartData);

  const handleShowCart = () => {

    console.log("mini cart icon clicked.....");

    if (isLoggedInUser && userId && !cartData) {
      getPendingCartAndUpdateState(userId, "P", dispatch);
    }


    var element = document.getElementById("miniCartIcon");
    element.classList.toggle("displayBlock");
    window.addEventListener('click', function (e) {
      if (document.getElementById('miniCartParentIcon').contains(e.target)) {
        console.log("inside");
      } else {
        console.log("outside");
        document.getElementById('miniCartIcon').classList.remove("displayBlock");
      }
    });

  }

  useEffect(() => {
    if (isLoggedInUser && userId) {
      getPendingCartAndUpdateState(userId, "P", dispatch);
    }

  }, [])

  return (
    <>
      <div className="mini-cart-container" id="miniCartParentIcon">
        <button
          variant="link"
          onClick={() => handleShowCart()}
          title="App Logo"
          className=""
        >
          {" "}
          <Image
            className={styles.logo}
            src="/images/cart.svg"
            alt="Next.js logo"
            width={30}
            height={30}
            priority
          />{" "}
        </button>



        <ul className="mini-cart-content" id="miniCartIcon">
          {pendingOrder !== null && pendingOrder !== undefined && Object.keys(pendingOrder).length > 0 && pendingOrder.items.length > 0 ?
            <li className="mini-cart-suggestion" >

              <table className="table table-hover">
                <thead className="thead-dark">
                  <tr>
                    <th scope="col" colSpan={3} > Your Basket</th>
                  </tr>
                  <tr>
                    <th scope="col"> Product</th>
                    <th scope="col">  Price </th>
                    <th scope="col">  Quantity </th>
                  </tr>
                </thead>
                <tbody>
                  {pendingOrder.items.map((item, index) =>
                    <React.Fragment key={index}>
                      <tr key={index}>
                        <td> {item?.product?.productName} </td>
                        <td> {item?.price} </td>
                        <td> {item?.quantity} </td>
                      </tr>

                      <tr>
                        <td colSpan={3}>
                          Product Total : {item?.price * item?.quantity}
                        </td>
                      </tr>
                    </React.Fragment>


                  )}
                  <tr>
                    <td colSpan={3}>
                      Order Total : {pendingOrder?.totalAmount}
                    </td>
                  </tr>

                  <tr>
                    <td colSpan={3}>
                      <Link className="btn btn-primary" href={`/basket-details`} > Show Basket </Link>
                    </td>
                  </tr>

                </tbody>
              </table>
            </li>
            :
            <li> Basket is empty</li>

          }
        </ul>

      </div>
    </>
  );
};

export default MiniCart;
