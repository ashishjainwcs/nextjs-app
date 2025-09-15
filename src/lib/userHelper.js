import { createAxiosInstance } from "./axiosServer";
import { login } from "@/reducers/user.reducer";


export function userIdAvailable(userEmail) {

    let userIdAvailable = true;
    return userIdAvailable;
}




export async function addUser(user, token = null) {
  try {
    const axios = createAxiosInstance(token);
    const response = await axios.post("/api/users", user);
    return response.data;
  } catch (error) {
    throw error;
  }
}




export async function loginUser(loginInfo, token = null) {
  try {
    const axios = createAxiosInstance(token);
    const response = await axios.post("/api/login", loginInfo);
    console.log("login api response : ", response);
    return response.data;
  } catch (error) {
    throw error;
  }
}


export function validateFields(inputString) {
    return (inputString==='') ? false : true;
}


export const updateStateWithLoggedInUserInfo = (dispatch, user) => {
  dispatch(login({
    userName: user.firstName+' '+user.lastName,
    userId: user._id,
    userType: user.userType,
    loggedIn: true
  }));
};