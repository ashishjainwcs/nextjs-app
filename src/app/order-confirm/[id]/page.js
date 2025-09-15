'use client'


import Header from "../../component/header/Header";
import Breadcrumb from "../../component/Breadcrumb/Breadcrumb";
import OrderConfirmationDetails from "./OrderConfirmationDetails";



function OrderConfirmation() {


    return <>
        
        <div className="home-page-container" >
            <Header  />
            <Breadcrumb />
            < OrderConfirmationDetails  />
        </div>

    </>
}

export default OrderConfirmation;