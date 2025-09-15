'use client'

import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import ProductList from "./ProductList";

function ProductListComponent() {

    return <>
        <div className="home-page-container">

            <Header  />
            <Breadcrumb />

            <ProductList />

        </div>
    </>
}

export default ProductListComponent;