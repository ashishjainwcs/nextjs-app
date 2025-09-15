'use client'

import { useEffect } from "react";
import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import AdminHomePage from "./AdminHomePage";
import { useSelector } from "react-redux";
import { getUserType } from "@/selectors/user.selector";

function HomePage() {

    const loggedInUserType = useSelector(getUserType);

    useEffect(() => {

        if (loggedInUserType !== "A") {
            // navigate to home page ??????
        }

    }, [])


    if (loggedInUserType !== "A") {
        return;
    } else {

        return <>

            <div className="home-page-container">
                <Header />
                <Breadcrumb />
                <AdminHomePage />
            </div>
        </>;
    }
}

export default HomePage;