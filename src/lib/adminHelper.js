import { createAxiosInstance } from "./axiosServer";
import { refreshCategories, updateCategory, addCategory, removeCategory } from "@/reducers/category.reducer";
import { refreshProduct, addProduct, updateProduct, removeProduct } from "@/reducers/product.reducer";
import Order from "@/models/Order";
import OrderItem from "@/models/OrderItem";


export async function updateCategories(dispatch, category, token = null) {
    try {

        console.log("UPDATE CATEGORY REQUEST : ", category);
        const axios = createAxiosInstance(token);

        const response = await axios.put(`/api/category`, category);
        console.log("update Category api response : ", response);

        dispatch(updateCategory(response.data.category));

        return response.data;

    } catch (error) {
        throw error;
    }
}


export async function fetchCategories(dispatch, token = null) {

    try {

        const axios = createAxiosInstance(token);

        const response = await axios.get(`/api/category`);
        console.log("fetch Category api response : ", response);

        updateStateWithCategoriesData(dispatch, response.data.categories)
        return response.data;

    } catch (error) {
        throw error;
    }
}

export const updateStateWithCategoriesData = (dispatch, categories) => {
    console.log("REFRESH CATEGORIES :::", categories);
    dispatch(refreshCategories(categories));
};



export async function addCategories(dispatch, category, token = null) {
    try {

        console.log("ADD CATEGORY REQUEST : ", category);
        const axios = createAxiosInstance(token);

        const response = await axios.post(`/api/category`, category);
        console.log("add Category api response : ", response);

        dispatch(addCategory(response.data.category));

        return response.data;

    } catch (error) {
        console.log("ADD CATEGORY Error", error);
        throw error;
    }
}



export async function deleteCategory(dispatch, categoryId, token = null) {
    try {

        console.log("DELETE CATEGORY REQUEST ID : ", categoryId);
        const axios = createAxiosInstance(token);

        /* delete api signature is .delete(url, config) so we are sending it as config data 
            axios itself parse this as request object.
            .post, .put have method signature as .post(url, request, config)
        */
        const response = await axios.delete(`/api/category`, { data: categoryId });
        console.log("update Category api response : ", response);

        dispatch(removeCategory(response.data.category));

        return response.data;

    } catch (error) {
        throw error;
    }
}




export async function fetchProducts(dispatch, token = null) {

    try {
        const axios = createAxiosInstance(token);

        const response = await axios.get(`/api/product`);
        console.log("fetch Product api response : ", response);

        dispatch(refreshProduct(response.data.products));

        return response.data;

    } catch (error) {
        throw error;
    }
}

export async function findProduct(dispatch, id, token = null) {

    try {
        const axios = createAxiosInstance(token);

        const response = await axios.get(`/api/product`, {
            params: { id }
        });
        console.log("find Product api response : ", response);

        //        dispatch(refreshProduct(response.data.products));

        return response.data.product;

    } catch (error) {
        throw error;
    }
}

export async function addProducts(dispatch, product, token = null) {
    try {

        console.log("ADD PRODUCT REQUEST : ", product);
        const axios = createAxiosInstance(token);

        const response = await axios.post(`/api/product`, product);
        console.log("add Product api response : ", response);

        const stateProduct = {
            ...response.data.product,
            category: { _id: response.data.product.category }
        }

        dispatch(addProduct(stateProduct));

        return response.data;

    } catch (error) {
        console.log("ADD PRODUT Error", error);
        throw error;
    }
}


export async function updateProducts(dispatch, product, token = null) {
    try {

        console.log("UPDATE PRODUCT REQUEST : ", product);
        const axios = createAxiosInstance(token);

        const response = await axios.put(`/api/product`, product);
        console.log("update Product api response : ", response);

        const stateProduct = {
            ...response.data.product,
            category: { _id: response.data.product.category }
        }

        dispatch(updateProduct(stateProduct));

        return response.data;

    } catch (error) {
        console.log("ADD PRODUT Error", error);
        throw error;
    }
}


export async function deleteProduct(dispatch, productId, token = null) {
    try {

        console.log("DELETE PRODUCT REQUEST ID : ", productId);
        const axios = createAxiosInstance(token);

        /* delete api signature is .delete(url, config) so we are sending it as config data 
            axios itself parse this as request object.
            .post, .put have method signature as .post(url, request, config)
        */
        const response = await axios.delete(`/api/product`, { data: productId });
        console.log("update Product api response : ", response);

        dispatch(removeProduct(response.data.product));

        return response.data;

    } catch (error) {
        throw error;
    }
}


