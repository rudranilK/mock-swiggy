import { useState } from "react";
import { LOGO_URL, LOGIN_TEXTS } from "../constants";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";

//* Header Component
const Header = () => {
  console.log("Re-render");

  const onlineStatus = useOnlineStatus();

  return (
    <div className="flex justify-between bg-gray-200 shadow-lg mb-2 sm:bg-yellow-100 lg:bg-green-100">
      <div className="logo-container">
        <img
          className="w-24"
          src={LOGO_URL}
          // TODO : serve from assets
          //   src="./public/logo-design-branding-logo-food-chicken-meal-1-5b5b4e837e90c.png"
        ></img>
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4">
          <li className="px-4">Online Status: {onlineStatus ? "✅" : "🔴"}</li>
          <li className="px-4">
            <Link to="/grocery"> Grocery </Link>
          </li>
          <li className="px-4">
            {/* <Link to="/"> Home </Link> */}
            <a href="/"> Home </a>
          </li>
          <li className="px-4">
            <Link to="/about"> About Us </Link>
          </li>
          <li className="px-4">
            <Link to="/contact"> Contact Us </Link>
          </li>
          <li className="px-4">Cart</li>
          <Login />
        </ul>
      </div>
    </div>
  );
};

export default Header;

//* Making a login button to render ONLY the button
//* If this is written inside Header, the Header component will re-render -> No need for that
const Login = () => {
  const [btnText, setBtnText] = useState("login");

  return (
    <button
      className="login"
      onClick={() => {
        const text =
          btnText === LOGIN_TEXTS.LOGIN
            ? LOGIN_TEXTS.LOGOUT
            : LOGIN_TEXTS.LOGIN;

        setBtnText(text);
      }}
    >
      {btnText}
    </button>
  );
};
