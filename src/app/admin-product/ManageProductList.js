import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct, fetchCategories, fetchProducts } from '@/lib/adminHelper';
import { getProducts } from '@/selectors/product.selector';
import { getCategories } from '@/selectors/category.selector';
import { useEffect } from 'react';
import { addProducts, updateProducts } from '@/lib/adminHelper';
import { getUserType } from '@/selectors/user.selector';


export default function ManageProductList() {

    const products = useSelector(getProducts);
    const categories = useSelector(getCategories);
    const loggedInUserType = useSelector(getUserType);

    const dispatch = useDispatch();


    const [show, setShow] = useState(false);
    const [prodData, setProdData] = useState({});
    const [errorMessage, setErrorMessage] = useState("");

    const [showAdd, setShowAdd] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [message, setMessage] = useState("");

    /* update product Modal */
    const handleShow = (product) => {
        setErrorMessage("");
        setProdData(product);
        setShow(true);
    }

    const handleClose = () => {
        setProdData({});
        setErrorMessage();
        setShow(false);
    }

    const handleSubmit = async (event) => {
        setShow(false);

        let productFound = products.filter((product) => product.productCode === prodData.productCode && product._id !== prodData._id);
        if (productFound !== null && productFound !== undefined && Object.keys(productFound).length > 0) {
            setErrorMessage("Product Code already exist !!!");
            /* setting modal display as true to display modal with error message */
            setShow(true);
        } else {

            /* updating local storage data with new categories object */
            try {
                await updateProducts(dispatch, prodData);

                setMessage("Product updated successfully!");

                setProdData({});

                setTimeout(() => {
                    setMessage(null);
                }, 5000);

            } catch (error) {
                console.error(error);
                setErrorMessage(
                    error.response?.data?.error ||
                    "Failed to update product. Please try again."
                );
                setShowAdd(true);
            }


        }
    }

    const updateStateWithProducts = (updatedProducts, action) => {

        dispatch({
            type: action,
            payload: {
                data: {
                    updatedProducts: updatedProducts
                }
            }
        })
    }


    /* Add product modal */
    const handleShowAdd = (product) => {
        setErrorMessage("");
        setProdData(product);
        setShowAdd(true);
    }

    const handleCloseAdd = () => {
        setProdData({});
        setErrorMessage();
        setShowAdd(false);
    }

    const handleSubmitAdd = async (event) => {
        console.log(prodData);
        setShowAdd(false);
        prodData.productImgSrc = 'https://m.media-amazon.com/images/I/61VuVU94RnL._SX679_.jpg';
        let productFound = products.filter((product) => product.productCode === prodData.productCode);
        if (productFound !== null && productFound !== undefined && Object.keys(productFound).length > 0) {
            console.log("false received in component function update product");
            setErrorMessage("Product Code already exist !!!");
            /* setting modal display as true to display modal with error message */
            setShow(true);
        } else {

            /* adding product in DB, and update state */
            try {
                await addProducts(dispatch, prodData);

                setMessage("Product added successfully!");

                setProdData({});

                setTimeout(() => {
                    setMessage(null);
                }, 5000);

            } catch (error) {
                console.error(error);
                setErrorMessage(
                    error.response?.data?.error ||
                    "Failed to update product. Please try again."
                );
                setShowAdd(true);
            }


        }
    }


    /* delete product modal */


    const handleShowDelete = (product) => {
        setProdData(product);
        setShowDelete(true);
    }

    const handleCloseDelete = () => {
        setErrorMessage();
        setShowDelete(false);
    }


    const handleSubmitDelete = async (event) => {
        setShowDelete(false);

        /* TODO : delete the product from DB and update state */
        try {
            await deleteProduct(dispatch, { id: prodData._id });

            setMessage("Product deleted successfully!");

            setProdData({});

            setTimeout(() => {
                setMessage(null);
            }, 5000);

        } catch (error) {
            console.error(error);
            setErrorMessage(
                error.response?.data?.error ||
                "Failed to delete product. Please try again."
            );
            setShowDelete(true);
        }


    }



    const handleChange = (event) => {
        console.log("typeing ..." + event.target.value);
        console.log(event.target.type);
        console.log(event.target.name);

        if (event.target.name === 'categoryCode') {
            setProdData({
                ...prodData,
                category: {
                    ...prodData.category,
                    _id: event.target.value
                }
            });

        } else {
            setProdData({
                ...prodData,
                [event.target.name]: event.target.name === 'productPrice' ? parseInt(event.target.value) : event.target.value
            });

        }

    };

    useEffect(() => {

        async function fetchData() {
            console.log("use effect : now calling fetch products");
            try {
                await fetchCategories(dispatch);
                await fetchProducts(dispatch);
            } catch (error) {
                console.error(error);
                setMessage(
                    error.response?.data?.error ||
                    "Failed to fetch products. Please reload page."
                );
            }
        };

        if (!products || products.length === 0) {
            fetchData();
        }

    }, []);


    if (loggedInUserType !== "A") {
        return;
    } else {
        return <>
            <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
                <div className="row mb-3 text-center">
                    <div className="col-sm-9 admin-categories-list">
                        <h1 className="mb-5">Admin - Manage Products</h1>

                        {message && <div className="alert alert-info">{message}</div>}

                        <div className="row row-cols-1 row-cols-md-1 g-4">
                            <table className="table table-hover">
                                <thead className="thead-dark">
                                    <tr>
                                        <th scope="col"> Code </th>
                                        <th scope="col">Product Name </th>
                                        <th scope="col"> Price </th>
                                        <th scope="col"> Image Path </th>
                                        <th scope="col"> Category </th>
                                        <th scope="col"> Action </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product, index) => (
                                        <tr key={index}>
                                            <td>{product.productCode} </td>
                                            <td>{product.productName} </td>
                                            <td>{product.productPrice} </td>
                                            <td className="scrollable-cell">{product.productImgSrc} </td>
                                            <td>
                                                {categories.map((category) => (
                                                    product.category._id === category._id ?
                                                        (category.categoryName) : ""
                                                ))}
                                            </td>
                                            <td>
                                                <Button variant="link" onClick={() => handleShow(product)}>
                                                    Edit
                                                </Button>
                                                |
                                                <Button variant="link" onClick={() => handleShowDelete(product)}>
                                                    Delete
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                    }
                                </tbody>
                            </table>

                        </div>

                        <Button onClick={() => handleShowAdd({})}>
                            Add Product
                        </Button>

                    </div>
                </div>
            </div>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Update Product</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form className='col-xxl-10' onSubmit={handleSubmit}>

                        <input className='form-control' readOnly type='hidden' value={prodData.productId} name='productId' />
                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Code : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='text' value={prodData?.productCode || ''} name='productCode' onChange={handleChange} />
                            </div>
                        </div>
                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Name : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='text' value={prodData?.productName || ''} name='productName' onChange={handleChange} />
                            </div>
                        </div>

                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Description : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='text' value={prodData?.productDescription || ''} name='productDescription' onChange={handleChange} />
                            </div>
                        </div>

                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Price : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='number' value={prodData?.productPrice || 0} name='productPrice' onChange={handleChange} />
                            </div>
                        </div>

                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Image : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='text' value={prodData.productImgSrc} name='productImgSrc' onChange={handleChange} />
                            </div>
                        </div>

                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Category Code : </label>
                            <div className="col-sm-8">

                                <select
                                    className="form-control"
                                    name="categoryCode"
                                    value={prodData.category && prodData.category._id}
                                    onChange={handleChange}
                                >
                                    {categories.map(cat => (
                                        <option key={cat._id} value={cat._id}>
                                            {cat.categoryName}
                                        </option>
                                    ))}
                                </select>

                            </div>
                        </div>

                    </form>


                    {errorMessage !== "" &&
                        <div className="row mb-3 text-left">
                            <label className=" col-form-label error-text">{errorMessage} </label>
                        </div>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={handleSubmit}>
                        Update
                    </Button>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                </Modal.Footer>
            </Modal>




            <Modal show={showAdd} onHide={handleCloseAdd}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Product</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form className='col-xxl-10' onSubmit={handleSubmitAdd}>

                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Code : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='text' value={prodData?.productCode || ''} name='productCode' onChange={handleChange} />
                            </div>
                        </div>
                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Name : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='text' value={prodData?.productName || ''} name='productName' onChange={handleChange} />
                            </div>
                        </div>

                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Description : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='text' value={prodData?.productDescription || ''} name='productDescription' onChange={handleChange} />
                            </div>
                        </div>

                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Price : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='number' value={prodData?.productPrice || 0} name='productPrice' onChange={handleChange} />
                            </div>
                        </div>

                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Product Image : </label>
                            <div className="col-sm-8">

                                <input className='form-control' type='text' value={prodData?.productImgSrc} name='productImgSrc' onChange={handleChange} defaultValue='https://m.media-amazon.com/images/I/61VuVU94RnL._SX679_.jpg' />
                            </div>
                        </div>

                        <div className="row mb-3 text-center">
                            <label className="col-sm-4 col-form-label">Category Code : </label>
                            <div className="col-sm-8">

                                <select
                                    className="form-control"
                                    name="categoryCode"
                                    value={prodData.category && prodData.category._id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select a category</option>
                                    {categories.map(cat => (
                                        <option key={cat._id} value={cat._id}>
                                            {cat.categoryName}
                                        </option>
                                    ))}
                                </select>

                            </div>
                        </div>

                    </form>


                    {errorMessage !== "" &&
                        <div className="row mb-3 text-left">
                            <label className=" col-form-label error-text">{errorMessage} </label>
                        </div>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={handleSubmitAdd}>
                        Add
                    </Button>
                    <Button variant="secondary" onClick={handleCloseAdd}>
                        Cancel
                    </Button>
                </Modal.Footer>
            </Modal>




            <Modal show={showDelete} onHide={handleCloseDelete}>
                <Modal.Header closeButton>
                    <Modal.Title>Delete Product</Modal.Title>
                </Modal.Header>
                <Modal.Body>Are you Sure, you want to delete {prodData.productName} ?
                    {errorMessage !== "" &&
                        <div className="row mb-3 text-left">
                            <label className=" col-form-label error-text">{errorMessage} </label>
                        </div>
                    }

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={handleSubmitDelete}>
                        Delete
                    </Button>
                    <Button variant="secondary" onClick={handleCloseDelete}>
                        Cancel
                    </Button>
                </Modal.Footer>
            </Modal>


        </>
    }
}

