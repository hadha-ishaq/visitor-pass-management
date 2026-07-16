import React from "react";
import { DashboardHeader } from "../components";
import { NavLink, Outlet } from "react-router-dom";
import useAuthContext from "../hooks/useAuthContext";

const AdminLayout = () => {
  const { user } = useAuthContext();
  return (
    <div className="flex w-full h-screen fixed">
      {/* // sidebar */}
      <div className="w-xs border-r border-zinc-300 p-5 bg-white">
        <div className="text-xl font-bold italic p-2">
          {user.agency.name || "AgencyName"}
        </div>

        <div className="flex mt-10 flex-col gap-3 sticky top-0">
          <NavLink
            to="/admin/"
            end
            className={({ isActive }) =>
              `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
            }
          >
            Passes
          </NavLink>
          <NavLink
            to="/admin/employees"
            className={({ isActive }) =>
              `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
            }
          >
            Employees
          </NavLink>
          <NavLink
            to="/admin/frontdesk"
            className={({ isActive }) =>
              `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
            }
          >
            Frontdesk
          </NavLink>
          <NavLink
            to="/admin/analytics"
            className={({ isActive }) =>
              `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
            }
          >
            Analytics
          </NavLink>
        </div>
      </div>
      <div className="w-full overflow-y-auto">
        <DashboardHeader />
        {/* // main content */}
        <main className="p-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
