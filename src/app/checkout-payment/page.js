'use client'

import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import CheckoutPaymentForm from "./CheckoutPaymentForm";



function CheckoutPayment() {


    return <>
        
        <div className="home-page-container" >
            <Header  />
            <Breadcrumb />
            < CheckoutPaymentForm/>
        </div>

    </>
}

export default CheckoutPayment;