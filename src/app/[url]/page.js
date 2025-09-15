'use client'
import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import { useParams } from "next/navigation";

function PageNotFound() {

    const params = useParams();

    return <>
        
        <div className="home-page-container" >
            <Header  />
            <Breadcrumb />

            <h2> Please check the URL : {params.url}</h2>
        </div>

    </>
}

export default PageNotFound;