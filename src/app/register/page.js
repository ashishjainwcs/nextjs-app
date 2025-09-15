'use client'
import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import RegistrationForm from "./RegistrationForm";


function RegistrationPage() {


    return <>
        
        <div className="home-page-container" >
            <Header  />
            <Breadcrumb />
            < RegistrationForm  />
        </div>

    </>
}

export default RegistrationPage;