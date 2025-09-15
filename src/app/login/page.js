'use client'
import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import LoginForm from "./LoginForm";


function LoginPage() {

    return <>
        <div className="home-page-container" >

            <Header  />
            <Breadcrumb />
            < LoginForm  />
        </div>

    </>
}

export default LoginPage;