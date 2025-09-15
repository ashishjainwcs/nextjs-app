'use client'
import Header from "../component/header/Header";
import Breadcrumb from "../component/Breadcrumb/Breadcrumb";
import CategoryList from "./CategoryList";

function CategoryListPage() {


    return <>
        <div className="home-page-container">

            <Header  />
            <Breadcrumb />

            <CategoryList />

        </div>
    </>
}

export default CategoryListPage;