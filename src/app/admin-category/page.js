'use client'

import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import { useEffect } from "react";
import ManageCategoryList from "./ManageCategoryList";
import { useSelector } from "react-redux";
import { getUserType } from "@/selectors/user.selector";


export default function ManageCategoryPage() {

    const loggedInUserType = useSelector(getUserType);

    useEffect(() => {

        console.log("loggedInUserType ::"+loggedInUserType);
        if (loggedInUserType !== "A") {
            // navigate to home page 
        }

    }, [])

    const navdata = [{
        path: 'admin-page',
        displayText: 'Manage Site'
    }];



    if (loggedInUserType !== "A") {
        return <></>
    } else {

        return <>
            <div className="home-page-container">

                <Header  />
                <Breadcrumb navData={navdata} />

                <ManageCategoryList  />

            </div>
        </>
    }
}

