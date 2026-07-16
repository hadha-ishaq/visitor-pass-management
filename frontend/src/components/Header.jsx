import React from "react";
import { Link, NavLink } from "react-router-dom";
import useAuthContext from "../hooks/useAuthContext";
import useLogout from "../hooks/useLogout";

const Header = () => {
  const { user } = useAuthContext();
  const { logout } = useLogout();
  const handleClick = () => {
    logout();
  };
  return (
    <header className="bg-white">
      <div className="container mx-auto flex items-center justify-between p-5">
        <Link to="/" className="text-3xl font-bold italic">
          Logo
        </Link>
        {user && (
          <div className="flex items-center gap-5">
            <div className="text-sm font-medium">{user.email}</div>
            <button
              className="bg-red-500 hover:bg-red-600 shadow-sm duration-150 rounded-lg text-white text-sm px-5 py-2 font-semibold cursor-pointer"
              onClick={handleClick}
            >
              Logout
            </button>
          </div>
        )}
        {!user && (
          <div className="flex items-center gap-5">
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `text-lg font-medium ${isActive ? "underline" : ""}`
              }
            >
              Login
            </NavLink>
            <NavLink
              to="/signup"
              className={({ isActive }) =>
                `text-lg font-medium ${isActive ? "underline" : ""}`
              }
            >
              Signup
            </NavLink>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
