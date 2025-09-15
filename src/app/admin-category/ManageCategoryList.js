import { useState } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useDispatch, useSelector } from "react-redux";
import { getCategories } from "@/selectors/category.selector";
import { addCategories, fetchCategories, updateCategories, deleteCategory } from "@/lib/adminHelper";
import { useEffect } from "react";

export default function ManageCategoryList() {

    const [message, setMessage] = useState();

    const categories = useSelector(getCategories);

    const dispatch = useDispatch();

    const [show, setShow] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [showAdd, setShowAdd] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [catData, setCatData] = useState({});



    const handleShow = (category) => {
        setErrorMessage("");
        setCatData(category);
        setShow(true);
    }

    const handleClose = () => {
        setCatData({});
        setShow(false);
    }

    /* updating..... category */
    const handleSubmit = async (event) => {
        setShow(false);

        let categoryFound = categories.filter((category) => category.categoryName === catData.categoryName && category.Id !== catData.Id);
        if (categoryFound !== null && categoryFound !== undefined && Object.keys(categoryFound).length > 0) {
            setErrorMessage("Category name already exist !!!");
            /* setting modal display as true to display modal with error message */
            setShow(true);
        } else {

            /* updating cateogry in DB */
            try {
                await updateCategories(dispatch, { id: catData._id, categoryId: catData.categoryId, categoryName: catData.categoryName });

                setMessage("Category updated successfully!");

                setCatData({});

                setTimeout(() => {
                    setMessage(null);
                }, 5000);

            } catch (error) {
                console.error(error);
                setErrorMessage(
                    error.response?.data?.error ||
                    "Failed to update category. Please try again."
                );
                setShow(true);
            }

        }
    }


    const handleShowAdd = (category) => {
        setErrorMessage("");
        setCatData(category);
        setShowAdd(true);
    }

    const handleCloseAdd = () => {
        console.log("handle close");
        setCatData({});
        setShowAdd(false);
    }


    const handleSubmitAdd = async (event) => {
        setShowAdd(false);

        let categoryFound = categories.filter((category) => category.categoryName === catData.categoryName);
        if (categoryFound !== null && categoryFound !== undefined && Object.keys(categoryFound).length > 0) {
            console.log("false received in component add function ");
            setErrorMessage("Category name already exist !!!");
            /* setting modal display as true to display modal with error message */
            setShowAdd(true);
        } else {

            /* adding cateogry in DB */
            try {
                await addCategories(dispatch, { categoryId: catData.categoryId, categoryName: catData.categoryName });

                setMessage("Category added successfully!");

                setCatData({});

                setTimeout(() => {
                    setMessage(null);
                }, 5000);

            } catch (error) {
                console.error(error);
                setErrorMessage(
                    error.response?.data?.error ||
                    "Failed to update category. Please try again."
                );
                setShowAdd(true);
            }


        }
    }


    const handleShowDelete = (category) => {
        setCatData(category);
        setShowDelete(true);
    }

    const handleCloseDelete = () => {
        setErrorMessage();
        setShowDelete(false);
    }

    const handleSubmitDelete = async (event) => {

        setShowDelete(false);

        /* TODO : delete the category from DB and update state */
        try {
            
            await deleteCategory(dispatch, { id: catData._id});

            setMessage("Category deleted successfully!");

            setCatData({});

            setTimeout(() => {
                setMessage(null);
            }, 5000);

        } catch (error) {
            console.error(error);
            setErrorMessage(
                error.response?.data?.error ||
                "Failed to delete category. Please try again."
            );
            setShowDelete(true);
        }


    }

    const handleChange = (e) => {
        setCatData({
            ...catData,
            [e.target.name]: e.target.value,
        });

    };

    useEffect(() => {

        console.log("use effect : now calling fetch categories");
        try {
            fetchCategories(dispatch);
        } catch (error) {
            console.error(error);
            setMessage(
                error.response?.data?.error ||
                "Failed to fetch category. Please reload page."
            );
        }
    }, []);

    return <>

        <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
            <div className="row mb-3 text-center">
                <div className="col-sm-9 admin-categories-list">
                    <h1 className="mb-5">Admin - Manage Categories</h1>

                    {message && <div className="alert alert-info">{message}</div>}

                    <div className="row row-cols-1 row-cols-md-1 g-4">
                        <table className="table table-hover">
                            <thead className="thead-dark">
                                <tr>
                                    <th scope="col"> Code </th>
                                    <th scope="col">Category Name </th>
                                    <th scope="col"> Action </th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.map((category, index) => (
                                    <tr key={index}>
                                        <td>{category.categoryId} </td>
                                        <td>{category.categoryName} </td>
                                        <td>
                                            <Button variant="link" onClick={() => handleShow(category)}>
                                                Edit
                                            </Button>
                                            |
                                            <Button variant="link" onClick={() => handleShowDelete(category)}>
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
                        Add Category
                    </Button>



                </div>
            </div>
        </div>

        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Update Category</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form className='col-xxl-10' onSubmit={handleSubmit}>
                    <div className="row mb-3 text-center">
                        <label className="col-sm-4 col-form-label">Category Name : </label>
                        <div className="col-sm-8">

                            <input className='form-control' type='text' value={catData.categoryName} name='categoryName' onChange={handleChange} />
                        </div>



                    </div></form>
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

        <Modal show={showDelete} onHide={handleCloseDelete}>
            <Modal.Header closeButton>
                <Modal.Title>Delete Category</Modal.Title>
            </Modal.Header>
            <Modal.Body>Are you Sure, you want to delete {catData.categoryName} ?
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




        <Modal show={showAdd} onHide={handleCloseAdd}>
            <Modal.Header closeButton>
                <Modal.Title>Add Category</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form className='col-xxl-10' onSubmit={handleSubmitAdd}>
                    <div className="row mb-3 text-center">
                        <label className="col-sm-4 col-form-label">Category Id : </label>
                        <div className="col-sm-8">

                            <input className='form-control' type='text' value={catData.categoryId} name='categoryId' onChange={handleChange} />
                        </div>
                    </div>
                    <div className="row mb-3 text-center">
                        <label className="col-sm-4 col-form-label">Category Name : </label>
                        <div className="col-sm-8">

                            <input className='form-control' type='text' value={catData.categoryName} name='categoryName' onChange={handleChange} />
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

    </>
}
