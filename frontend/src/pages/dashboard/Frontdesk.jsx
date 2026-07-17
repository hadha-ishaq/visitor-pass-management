import React, { useEffect, useState } from "react";
import useAuthContext from "../../hooks/useAuthContext";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { CSVLink } from "react-csv";

const Frontdesk = () => {
  const [users, setUsers] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { user } = useAuthContext();

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      const res = await fetch("/api/users?role=frontdesk", {
        method: "GET",
        headers: {
          authorization: `Bearer ${user.token}`,
        },
      });
      const json = await res.json();
      setIsLoading(false);
      if (json.success) {
        setUsers(json.data);
      }
    };
    fetchUsers();
  }, []);
  return (
    <>
      <div className="flex gap-5 justify-between">
        <h1 className="text-3xl font-bold">Frontdesk / Security</h1>
        <div className="flex items-center justify-end gap-5">
          {users && (
            <CSVLink
              className="bg-zinc-500 px-3 py-2 rounded-sm shadow text-white text-sm font-medium"
              data={users}
              filename="users.csv"
            >
              Export as CSV
            </CSVLink>
          )}
          <Link
            to="create"
            className="bg-zinc-700 text-white text-sm font-semibold px-5 py-3 rounded-lg cursor-pointer active:scale-95 duration-150 shadow-md"
          >
            Add New
          </Link>
        </div>
      </div>
      <div className="my-10">
        {isLoading && <p>Loading...</p>}
        {users && (
          <table className="table-auto rounded-2xl w-full overflow-hidden border-collapse bg-white shadow-md">
            <thead className="bg-zinc-100">
              <tr>
                <th className="px-5 py-3 text-left">Name</th>
                <th className="px-5 py-3 text-left">Email</th>
                <th className="px-5 py-3 text-right">Created At</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr className="border-t border-zinc-200" key={u._id}>
                  <td className="px-5 py-3 text-left">{u.name}</td>
                  <td className="px-5 py-3 text-left">{u.email}</td>
                  <td className="px-5 py-3 text-right">
                    {format(new Date(u.createdAt), "dd MMM yyyy, hh:mm a")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!users?.length && !isLoading && (
          <div className="bg-zinc-100 border border-zinc-500 rounded-xl text-2xl text-center p-10 font-semibold">
            No Frontesk User Found
          </div>
        )}
      </div>
    </>
  );
};

export default Frontdesk;
