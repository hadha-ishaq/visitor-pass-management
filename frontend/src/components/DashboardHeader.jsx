import React from "react";
import useAuthContext from "../hooks/useAuthContext";
import useLogout from "../hooks/useLogout";

const DashboardHeader = () => {
  const { user } = useAuthContext();
  const { logout } = useLogout();
  const handleClick = () => {
    logout();
  };
  return (
    <div className="flex items-center justify-end p-5 border-b border-zinc-300 w-full bg-white ">
      {user && (
        <div className="flex items-center gap-5">
          <div className="text-sm font-medium">
            <div>{user.name}</div>
            <div className="text-xs text-zinc-500">{user.email}</div>
          </div>
          <button
            className="border border-red-500 bg-red-100 hover:bg-red-200 shadow-sm duration-150 rounded-lg text-red-500 text-sm px-5 py-2 font-semibold cursor-pointer"
            onClick={handleClick}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default DashboardHeader;
