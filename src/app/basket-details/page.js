'use client'

import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import BasketPageMainComponent from "./BasketPageMainComponent";


function BasketPage() {

    return <>
        
        <div className="home-page-container" >
            <Header  />
            <Breadcrumb />
            < BasketPageMainComponent  />
        </div>

    </>
}
export default BasketPage;