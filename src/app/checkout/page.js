'use client'

import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import CheckoutPage from "./CheckoutPage";



function Checkout() {


    return <>
        
        <div className="home-page-container" >
            <Header  />
            <Breadcrumb />
            < CheckoutPage  />
        </div>

    </>
}

export default Checkout;