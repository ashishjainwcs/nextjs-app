'use client'

import Header from "../header/Header";
import RecommendedProducts from "../marketing/RecommendedProducts";
import HomePageCarousel from "./HomePageCarousel";
import { useSelector } from "react-redux";
import { getProducts } from "@/selectors/product.selector";
import { useEffect } from "react";
import { fetchProducts } from "@/lib/adminHelper";
import { useDispatch } from "react-redux";

function HomePage() {

    let recommendedProducts = useSelector(getProducts);
    const dispatch = useDispatch();


    useEffect(() => {
        async function fetchProductList() {
            console.log("use effect : now calling fetch products");
            try {
                await fetchProducts(dispatch);

            } catch (error) {
                console.error(error);
            }
        }

        if (!recommendedProducts || recommendedProducts.length === 0) {
            fetchProductList();
        }

    }, [])

    if (!recommendedProducts || recommendedProducts.length === 0) {
        recommendedProducts=[];
    }

    return (
        <>
            <div className="home-page-container">
                <Header />
                <HomePageCarousel />
                <RecommendedProducts recommendedProducts={recommendedProducts} />

            </div>
        </>
    );
}

export default HomePage;
