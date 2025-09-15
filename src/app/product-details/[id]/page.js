'use client'

import { useParams } from "next/navigation";
import Header from "../../component/header/Header";
import Breadcrumb from "@/app/component/Breadcrumb/Breadcrumb";

import ProductDetail from "@/app/component/catalog/products/ProductDetail";
import { useState } from "react";
import { findProduct } from "@/lib/adminHelper";

function ProductDetailPage() {

    let params = useParams();

    const navdata = [{
        path: 'product-list',
        displayText: 'Shop'
    }];
    console.log(navdata);

    return <>

        <div className="home-page-container">

            <Header />
            <Breadcrumb navData={navdata} />

            <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary  rounded-end register-form-margin">
                <div className="row mb-3 text-center">
                    <div className="">
                        <h1 className="mb-5">Product Details</h1>

                        <div className="">
                            <ProductDetail id={params.id} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}
export default ProductDetailPage;