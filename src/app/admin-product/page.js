'use client'

import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import { useEffect } from "react";
import ManageProductList from "./ManageProductList";
import { useSelector } from "react-redux";
import { getUserType } from "@/selectors/user.selector";


export default function ManageProductPage() {

    const loggedInUserType = useSelector(getUserType);

    useEffect(() => {

        console.log("loggedInUserType ::" + loggedInUserType);
        if (loggedInUserType !== "A") {
            // navigate to home page 
        }

    }, [loggedInUserType])

    const navdata = [{
        path: 'admin-page',
        displayText: 'Manage Site'
    }];




    if (loggedInUserType !== "A") {
        return <></>
    } else {


        return <>
            <div className="home-page-container">

                <Header />
                <Breadcrumb navData={navdata} />

                <ManageProductList />

            </div>
        </>
    }
}

