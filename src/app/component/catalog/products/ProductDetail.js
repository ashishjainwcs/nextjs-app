import { getUserType } from "@/selectors/user.selector";
import { useSelector } from "react-redux";
import { getCategories } from "@/selectors/category.selector";
import { useEffect } from "react";
import { fetchCategories } from "@/lib/adminHelper";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { findProduct } from "@/lib/adminHelper";
import Image from "next/image";
import AddToCart from "../../cart/AddToCart";
import BuyNow from "../../cart/BuyNow";


function ProductDetail({ id }) {

    const [product, setProduct] = useState();

    const loggedInUserType = useSelector(getUserType);
    const categories = useSelector(getCategories);

    const dispatch = useDispatch();

    console.log("Product detail id: ", id);
    useEffect(() => {

        async function fetchProductList() {
            console.log("use effect : now calling find product");
            try {
                const prodResult = await findProduct(dispatch, id);
                setProduct(prodResult);

            } catch (error) {
                console.error(error);
            }
        }
        async function fetchCategoriesist() {
            console.log("use effect : now calling fetch categories");
            try {
                await fetchCategories(dispatch);

            } catch (error) {
                console.error(error);
            }
        }
        if (!product || product === undefined) {
            fetchProductList();
        }
        if (!categories || categories.length === 0) {
            fetchCategoriesist();
        }
    }, [])

    console.log("Product - detail component - product : ", product, id);


    return <>
        <div className="product-detail-container">

            <div className="card h-100" >

                {!product ? (
                    <p>Loading...</p>
                ) : (
                    <table>
                        <tbody>
                            <tr>
                                <td>

                                    <Image className="card-img-top" width={679} height={679}
                                        style={{ width: '100%', height: 'auto' }}
                                        src={product.productImgSrc} alt="..." />

                                </td>
                                <td>
                                    <div className="card-body">
                                        <h5 className="card-title">{product.productName}</h5>
                                        <p className="card-text">Price    : {product.productPrice}</p>
                                        <p className="card-text">Description    : {product.productDescription}</p>
                                        <p className="card-text">Category :{categories && categories.map((category) => (
                                            category._id === product.category._id ?
                                                (category.categoryName) : ""
                                        ))}</p>
                                    </div>
                                    <div className="card-footer text-center">
                                        {loggedInUserType !== "" ? <span>
                                                <p><BuyNow label="Buy Now"  productId={product._id} price={product.productPrice} /></p>

                                                <p><AddToCart label="Add to Cart"  productId={product._id} price={product.productPrice} /></p>

                                        </span> : <span>

                                        </span>
                                        }
                                    </div>

                                </td>
                            </tr>
                        </tbody>
                    </table>
                )}
            </div>
        </div>

    </>
}
export default ProductDetail;