import { userIdAvailable, addUser } from "@/lib/userHelper";
import { useState } from "react";
import { useSelector } from "react-redux";
import { getUserType } from "@/selectors/user.selector";

function RegistrationForm() {
  const [formData, setFormData] = useState({});

  const [errors, setErrors] = useState({});

  const [message, setMessage] = useState("");
  const loggedInUserType = useSelector(getUserType);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (event) => {
    event.preventDefault(); // stop page refresh

    const firstName = event.target.elements.firstName.value;
    const lastName = event.target.elements.lastName.value;
    const dateOfBirth = event.target.elements.dateOfBirth.value;
    const address = event.target.elements.address.value;
    const email = event.target.elements.email.value;
    const password = event.target.elements.password.value;
    const passwordVerify = event.target.elements.passwordVerify.value;
    const phoneNumber = event.target.elements.phoneNumber.value;

    let errorFound = "false";
    const newErrors = {};

    if (!validateFields(firstName)) {
      errorFound = "true";
      newErrors.firstName = "Please enter first name";
    }
    if (!validateFields(lastName)) {
      errorFound = "true";
      newErrors.lastName = "Please enter last name";
    }
    if (!validateFields(dateOfBirth)) {
      errorFound = "true";
      newErrors.dateOfBirth = "Please enter Date of birth";
    }
    if (!validateFields(address)) {
      errorFound = "true";
      newErrors.address = "Please enter address";
    }
    if (!validateFields(email)) {
      errorFound = "true";
      newErrors.email = "Please enter email";
    }
    if (!validateFields(password)) {
      errorFound = "true";
      newErrors.password = "Please enter Password";
    }
    if (!validateFields(passwordVerify)) {
      errorFound = "true";
      newErrors.passwordVerify = "Please enter verify password";
    } else {
      if (password !== passwordVerify) {
        errorFound = "true";
        newErrors.passwordMatch = "Password and verify password must be same";
      }
    }
    if (!validateFields(phoneNumber)) {
      errorFound = "true";
      newErrors.phoneNumber = "Please enter phone number";
    }

    if (loggedInUserType && loggedInUserType ==='A' && event.target.elements.userType.value==="") {
      errorFound = "true";
      newErrors.userType = "Please select user type";
    }
    if (errorFound === "true") {
      setErrors(newErrors);
      return;
    } else {
      setErrors({});
      console.log("Form submitted:", formData);
    }

    if (!userIdAvailable(email)) {
      alert(
        "this email is already registered..., Please register with other email..."
      );
      return;
    }
    const user = {
      firstName: firstName,
      lastName: lastName,
      gender: "M",
      dateOfBirth: dateOfBirth,
      address: address,
      email: email,
      password: password,
      phoneNumber: phoneNumber,
      userType: loggedInUserType && loggedInUserType ==='A'? event.target.elements.userType.value : "C",
    };

    /* TODO - adding new user information in DB */
    try {
      const addedUserInfo = await addUser(user, null);
      setMessage("User registered successfully!");


      /* TODO - update state with user login */
      loginUser(addedUserInfo);

      /* TODO - after login, redirect user to homepage */


      setFormData({});
      event.target.reset();
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.error ||
        "Failed to register user. Please try again."
      );
    }
  };

  function validateFields(inputString) {
    return inputString === "" ? false : true;
  }

  const loginUser = (user) => {
    /*
        update state object with the loggedin user details
    */
  };


  return (
    <div className="mt-10  p-4 bg-secondary bg-opacity-10 border border-secondary rounded-end register-form-margin">
      <div className="row mb-3 text-center">
        <div className="col-sm-6">
          {
            loggedInUserType && loggedInUserType === 'A' ? (
              <h1 className="mb-5">Create User</h1>
            ) : (
              <h1 className="mb-5">Registration Form</h1>
            )
          }
        </div>
      </div>

      {message && <div className="alert alert-info">{message}</div>}

      <form className="col-xxl-6" onSubmit={handleSubmit}>
        <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">First Name</label>
          <div className="col-sm-8">
            <input
              className="form-control"
              type="text"
              placeholder="Enter First Name"
              name="firstName"
              onChange={handleChange}
            />
            {errors.firstName && (
              <div className="text-danger text-start">{errors.firstName}</div>
            )}
          </div>
        </div>
        <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">Last Name</label>
          <div className="col-sm-8">
            <input
              className="form-control"
              type="text"
              placeholder="Enter Last Name"
              name="lastName"
              onChange={handleChange}
            />
            {errors.lastName && (
              <div className="text-danger text-start">{errors.lastName}</div>
            )}
          </div>
        </div>
        <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">Gender</label>
          <div className="col-sm-8">
            <div>
              <input type="radio" id="genderM" name="gender" value="M" />
              <label>Male</label>
            </div>

            <div>
              <input type="radio" id="genderF" name="gender" value="F" />
              <label>Female</label>
            </div>
          </div>
        </div>

        <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">Date of Birth</label>
          <div className="col-sm-8">
            <input
              className="form-control"
              type="date"
              name="dateOfBirth"
              onChange={handleChange}
            />
            {errors.dateOfBirth && (
              <div className="text-danger text-start">{errors.dateOfBirth}</div>
            )}
          </div>
        </div>

        <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">Address</label>
          <div className="col-sm-8">
            <input
              className="form-control"
              type="text"
              placeholder="Enter Address"
              name="address"
              onChange={handleChange}
            />
            {errors.address && (
              <div className="text-danger text-start">{errors.address}</div>
            )}
          </div>
        </div>

        <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">Email</label>
          <div className="col-sm-8">
            <input
              className="form-control"
              type="email"
              placeholder="Enter email"
              name="email"
              onChange={handleChange}
            />
            {errors.email && (
              <div className="text-danger text-start">{errors.email}</div>
            )}
          </div>
        </div>

        <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">Enter Password</label>
          <div className="col-sm-8">
            <input
              className="form-control"
              type="password"
              placeholder="Enter Password"
              name="password"
              onChange={handleChange}
            />
            {errors.password && (
              <div className="text-danger text-start">{errors.password}</div>
            )}
          </div>
        </div>

        <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">Verify Password</label>
          <div className="col-sm-8">
            <input
              className="form-control"
              type="password"
              placeholder="Verify Password"
              name="passwordVerify"
              onChange={handleChange}
            />
            {errors.passwordVerify && (
              <div className="text-danger text-start">
                {errors.passwordVerify}
              </div>
            )}
            {errors.passwordMatch && (
              <div className="text-danger text-start">
                {errors.passwordMatch}
              </div>
            )}
          </div>
        </div>
        <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">Phone Number</label>
          <div className="col-sm-8">
            <input
              className="form-control"
              type="text"
              placeholder="Enter Phone number"
              name="phoneNumber"
              onChange={handleChange}
            />
            {errors.phoneNumber && (
              <div className="text-danger text-start">{errors.phoneNumber}</div>
            )}
          </div>
        </div>

        {loggedInUserType && loggedInUserType === 'A' && <div className="row mb-3 text-center">
          <label className="col-sm-4 col-form-label">User Type</label>
          <div className="col-sm-8">
            <select
              className="form-control"
              name="userType"
              onChange={handleChange}
            >
              <option value="">Select User Type</option>
              <option value="A">Admin</option>
              <option value="C">Customer</option>
            </select>
            {errors.phoneNumber && (
              <div className="text-danger text-start">{errors.userType}</div>
            )}
          </div>
        </div>
        }

        <div className="row mb-3 text-center">
          <div className="col-sm-8">
            <input
              type="submit"
              className="btn btn-primary mt-2"
              value={loggedInUserType && loggedInUserType === 'A' ? 'Create User' : 'RegisterMe' }
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default RegistrationForm;
