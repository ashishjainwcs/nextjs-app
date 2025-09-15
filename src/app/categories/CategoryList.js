import Category from "../component/catalog/categories/Category";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchCategories } from "@/lib/adminHelper";
import { getCategories } from "@/selectors/category.selector";
import { useDispatch } from "react-redux";

function CategoryList() {

    const categories = useSelector(getCategories);


    const [message, setMessage] = useState();


    const dispatch = useDispatch();


    useEffect(() => {

        async function fetchCategoryList() {
            console.log("use effect : now calling fetch categories");
            try {
                await fetchCategories(dispatch);

            } catch (error) {
                console.error(error);
                setMessage(
                    error.response?.data?.error ||
                    "Failed to fetch category. Please reload page."
                );
            }
        }

        if (!categories || categories.length == 0) {
            fetchCategoryList();
        }

    }, [])


    return <>
        <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
            <div className="row mb-3 text-center">
                <div className="col-sm-12">
                    <h1 className="mb-5">Category Listing</h1>

                    {message && <div className="alert alert-info">{message}</div>}

                    <div className="row row-cols-1 row-cols-md-5 g-4">
                        {categories.map((category, index) => (

                            <Category key={index} categoryProp={category} indexProp={index} />
                        ))
                        }
                    </div>


                </div>
            </div>
        </div>
    </>
}

export default CategoryList;