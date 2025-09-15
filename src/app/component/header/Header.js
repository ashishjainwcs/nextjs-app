import styles from "./../../page.module.css";

import Link from "next/link";

import SearchBarSuggestions from "../search/SearchBarSuggestions";
import MiniCart from "./MiniCart";
import Image from "next/image";
import { useSelector } from "react-redux";
import { getUserId, getUserName, getUserType } from "@/selectors/user.selector";
import { useDispatch } from "react-redux";
import { logout } from "@/reducers/user.reducer";
import { getProducts } from "@/selectors/product.selector";
import { useEffect } from "react";
import { fetchProducts } from "@/lib/adminHelper";
import { login } from "@/reducers/user.reducer";

function Header() {
  const loggedInUser = useSelector(getUserName);
  const loggedInUserType = useSelector(getUserType);
  const loggedInUserId = useSelector(getUserId);

  const products = useSelector(getProducts);
  const dispatch = useDispatch();

  console.log("loggedInUserId:::" + loggedInUserId);

  const handleLogout = () => {
    dispatch(logout);
    const loginToken = {
      loggedInUser: "",
      loggedInUserId: "",
      loggedInUserType: ""
    }
    localStorage.setItem("loginToken", JSON.stringify(loginToken));
  };

  useEffect(() => {
    async function fetchProductList() {
      console.log("use effect : now calling fetch products");
      try {
        await fetchProducts(dispatch);

      } catch (error) {
        console.error(error);
        setMessage(
          error.response?.data?.error ||
          "Failed to fetch category. Please reload page."
        );
      }
    }

    if (!products || products.length === 0) {
      fetchProductList();
    }
    if (!loggedInUserId || loggedInUserId === undefined || loggedInUserId === '') {
      let loginData = JSON.parse(localStorage.getItem("loginToken"));
      if (!loginData || !loginData.loggedInUserId || !loginData.loggedInUser || !loginData.loggedInUserType) {
        const loginToken = {
          loggedInUser: "",
          loggedInUserId: "",
          loggedInUserType: ""
        }
        localStorage.setItem("loginToken", JSON.stringify(loginToken));
      } else {
        dispatch(login({
            userName: loginData.loggedInUser,
            userId: loginData.loggedInUserId,
            userType: loginData.loggedInUserType,
            loggedIn: true
          }));
      }
    }

  }, []);

  return (
    <>
      <div className="header">
        <table className="table">
          <tbody>
            <tr>
              <td style={{ width: "10%" }}>
                <div className="logo">
                  <a href="/" title="Boots Logo">
                    {" "}
                    <Image
                      className={styles.logo}
                      src="/globe.svg"
                      alt="Next.js logo"
                      width={120}
                      height={75}
                      priority
                    />{" "}
                  </a>
                </div>
              </td>
              <td
                style={{ width: "15%" }}
                className="text-start header-links-bottom"
              >
                <Link className="" href="/categories">
                  Categories
                </Link>
                &nbsp;|&nbsp;
                <Link className="" href="/product-list">
                  {" "}
                  Shop{" "}
                </Link>
              </td>
              <td style={{ width: "40%" }}>
                <div className="headerSearchBox">
                  <SearchBarSuggestions />
                </div>
              </td>
              {loggedInUser && loggedInUser !== "" ? (
                <td
                  style={{ width: "35%" }}
                  className="text-end header-links-bottom"
                >
                  <MiniCart />
                  Welcome {loggedInUser}
                  &nbsp;|&nbsp;
                  <a href="/" onClick={handleLogout}>
                    Logout
                  </a>
                  {loggedInUserType === "A" && (
                    <span>
                      &nbsp;|&nbsp;
                      <Link href="/admin-page">Manage Site</Link>
                       &nbsp;|&nbsp;
                      <Link className="" href="/register">
                    {" "}
                    Create User
                  </Link>
                    </span>
                    
                  )}
                </td>
              ) : (
                <td
                  style={{ width: "20%" }}
                  className="text-end header-links-bottom"
                >
                  <Link className="" href="/login">
                    Login
                  </Link>{" "}
                  |
                  <Link className="" href="/register">
                    {" "}
                    Signup
                  </Link>
                </td>
              )}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Header;
