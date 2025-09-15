import { validateFields } from "@/lib/userHelper";
import { useState } from "react";
import { loginUser } from "@/lib/userHelper";
import { useDispatch } from "react-redux";
import { updateStateWithLoggedInUserInfo } from "@/lib/userHelper";
import { useRouter } from "next/navigation";

function LoginForm() {
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState({});
    const dispatch = useDispatch();
    const router = useRouter();

    const handleSubmit = async (event) => {

        event.preventDefault(); // stop page refresh

        const userName = event.target.elements.username.value;
        const password = event.target.elements.password.value;

        let errorFound = 'false';
        let newErrors = {};

        if (!validateFields(userName)) {
            newErrors.username = "Please enter username";
            errorFound = 'true';
        }
        if (!validateFields(password)) {
            newErrors.password = "Please enter password";
            errorFound = 'true';
        }
        if (errorFound === 'true') {
            errorFound = 'false';
            setErrors(newErrors);
            return;
        } else {
            setErrors({});
            console.log("Form submitted:");
        }

        const loginInfo = {
            email: userName,
            password: password
        };

        try {
            const loginUserInfo = await loginUser(loginInfo, null);
            setMessage("Login successful!");

            updateStateWithLoggedInUserInfo(dispatch, loginUserInfo.user);

            const loginToken = {
                loggedInUser: loginUserInfo.user.firstName + ' ' + loginUserInfo.user.lastName,
                loggedInUserId: loginUserInfo.user._id,
                loggedInUserType: loginUserInfo.user.userType

            }
            localStorage.setItem("loginToken", JSON.stringify(loginToken));

            event.target.reset();
            router.push("/");
        } catch (error) {
            console.error(error);
            setMessage(
                error.response?.data?.error ||
                "Failed to login. Please try again."
            );
        }

    }

    return <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
        <div className="row mb-3 text-center">
            <div className="col-sm-6">
                <h1 className="mb-5">Login</h1>
            </div></div>

        {message && <div className="alert alert-info">{message}</div>}

        <form className='col-xxl-6' onSubmit={handleSubmit}>
            <div className="row mb-3 text-center">
                <label className="col-sm-4 col-form-label">UserName/Email</label>
                <div className="col-sm-8">
                    <input className='form-control' type='text' placeholder='Enter username/ email' name='username' />
                    {errors.username && (<div className="text-danger text-start">{errors.username}</div>
            )}
                </div>
            </div>

            <div className="row mb-3 text-center">
                <label className="col-sm-4 col-form-label">Enter Password</label>
                <div className="col-sm-8">
                    <input className='form-control' type='password' placeholder='Enter Password' name='password' />
                    {errors.password && (<div className="text-danger text-start">{errors.password}</div>)}                 
                </div>
            </div>



            <div className="row mb-3 text-center">
                <div className="col-sm-8">
                    <input type='submit' className='btn btn-primary mt-2' value="Login" />
                </div>
            </div>

        </form>
    </div>
}

export default LoginForm;