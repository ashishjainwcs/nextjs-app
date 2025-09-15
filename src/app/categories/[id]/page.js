'use client'

import { useParams } from "next/navigation";
import Product from "@/app/component/catalog/products/Product";
import Header from "@/app/component/header/Header";
import Breadcrumb from "@/app/component/Breadcrumb/Breadcrumb";
import { useSelector } from "react-redux";
import { getProducts } from "@/selectors/product.selector";

function CategoryProductPage() {

    const products = useSelector(getProducts);
    const params = useParams();

    const navdata = [{
        path: 'categories',
        displayText: 'CategoryList'
    }];
    console.log("category product list : ", products, " category id ", params.id);

    return <>

        <div className="home-page-container">

            <Header />
            <Breadcrumb navData={navdata} />

            <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
                <div className="row mb-3 text-center">
                    <div className="col-sm-12">
                        <h1 className="mb-5"> Category Products </h1>
                        <div className="row row-cols-1 row-cols-md-3 g-4">
                            {products.map((product, index) => (
                                product.category && product.category._id === params.id &&
                                <Product key={index} productProp={product} indexProp={index} />

                            ))
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </>
}
export default CategoryProductPage;