import Link from "next/link";
import { getUserType } from "@/selectors/user.selector";
import { getCategories } from "@/selectors/category.selector";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCategories } from "@/lib/adminHelper";
import Image from "next/image";
import AddToCart from "../../cart/AddToCart";
import BuyNow from "../../cart/BuyNow";

function Product({ productProp, indexProp }) {
    const loggedInUserType = useSelector(getUserType);
    const categories = useSelector(getCategories);
    const product = productProp;
    const index = indexProp;
    const dispatch = useDispatch();


    useEffect(() => {

        async function fetchCategoryList() {
            console.log("use effect : now calling fetch categories");
            try {
                await fetchCategories(dispatch);

            } catch (error) {
                console.error(error);
                setMessage(
                    error.response?.data?.error ||
                    "Failed to fetch category. Please reload page."
                );
            }
        }

        if (!categories || categories.length == 0) {
            fetchCategoryList();
        }


    }, [])


    return <>
        <div className="col" key={index}>

            <div key={index} className="card h-100" >
                <Link href={`/product-details/${product._id}`} >

                    <Image className="card-img-top" width={679} height={679}
                        style={{ width: '100%', height: 'auto' }}
                        src={product.productImgSrc} alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">{product.productName}</h5>
                        <p className="card-text">Price    : {product.productPrice}</p>
                        <p className="card-text">Category :{categories.map((category) => (
                            product.category._id === category._id ?
                                (category.categoryName) : ""
                        ))}</p>
                    </div>
                </Link>
                <div className="card-footer text-center">
                    {loggedInUserType !== "" ? (
                        <div className="d-flex w-100">
                        <div className="w-50 d-flex justify-content-center">
                            <BuyNow
                                label="Buy Now"
                                productId={product._id}
                                price={product.productPrice}
                            />
                        </div>
                        <div className="w-50 d-flex justify-content-center">
                            <AddToCart
                                label="Add to Cart"
                                productId={product._id}
                                price={product.productPrice}
                            />
                        </div>
                    </div>) : null
                    }
                </div>
            </div>
        </div>

    </>
}
export default Product;