import React from "react";
import { DashboardHeader } from "../components";
import { NavLink, Outlet } from "react-router-dom";
import { useAuthContext } from "../hooks";

const DashboardLayout = () => {
  const { user } = useAuthContext();
  const role = user.role ?? "";
  const allowedRoles = ["admin", "employee", "frontdesk", "visitor"];

  if (!allowedRoles.includes(role)) {
    return <p>Access denied!</p>;
  }

  return (
    <div className="flex w-full h-screen fixed">
      {/* // sidebar */}
      <div className="w-xs border-r border-zinc-300 p-5 bg-white">
        <div className="text-xl font-bold italic p-2">
          {user.agency.name || "AgencyName"}
        </div>

        <div className="flex mt-10 flex-col gap-3 sticky top-0">
          {role === "admin" && (
            <>
              <NavLink
                to="home"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="passes"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Passes
              </NavLink>
              <NavLink
                to="appointments"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Appointments
              </NavLink>
              <NavLink
                to="employees"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Employees
              </NavLink>
              <NavLink
                to="frontdesk"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Frontdesk
              </NavLink>
              <NavLink
                to="visitors"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Visitors
              </NavLink>
            </>
          )}
          {role === "employee" && (
            <>
              <NavLink
                to="passes"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Passes
              </NavLink>
              <NavLink
                to="appointments"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Appointments
              </NavLink>
            </>
          )}
          {role === "frontdesk" && (
            <>
              <NavLink
                to="checkin"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Check In
              </NavLink>
              <NavLink
                to="checkout"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Check Out
              </NavLink>
              <NavLink
                to="passes"
                className={({ isActive }) =>
                  `${isActive ? "bg-zinc-500 text-white" : "text-zinc-600 hover:bg-zinc-200"} font-medium text-lg px-5 py-3 rounded-sm duration-150 active:scale-97`
                }
              >
                Passes
              </NavLink>
            </>
          )}
        </div>
      </div>

      {/* Page section */}
      <div className="w-full flex flex-col">
        <DashboardHeader />
        {/* // main content */}
        <main className="p-5 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
