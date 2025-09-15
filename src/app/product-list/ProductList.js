import { getProducts } from "@/selectors/product.selector";
import Product from "../component/catalog/products/Product";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchProducts } from "@/lib/adminHelper";
import { useState } from "react";


function ProductList() {
    const products = useSelector(getProducts);
    const dispatch = useDispatch();
    const [message, setMessage] = useState();

    useEffect(() => {

        async function fetchProductList() {
            console.log("use effect : now calling fetch products");
            try {
                await fetchProducts(dispatch);

            } catch (error) {
                console.error(error);
                setMessage(
                    error.response?.data?.error ||
                    "Failed to fetch category. Please reload page."
                );
            }
        }

        if (!products || products.length == 0) {
            fetchProductList();
        }

    }, []);

    return (
        <>
            <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
                <div className="row mb-3 text-center">
                    <div className="col-sm-12">
                        <h1 className="mb-5">Product Listing</h1>
                        {message && <div className="alert alert-info">{message}</div>}
                        <div className="row row-cols-1 row-cols-md-5 g-4">
                            {products &&
                                products.map((product, index) => (
                                    <Product
                                        key={index}
                                        productProp={product}
                                        indexProp={index}
                                    />
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ProductList;
