import React, { useEffect, useState } from "react";
import useAuthContext from "../../hooks/useAuthContext";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { CSVLink } from "react-csv";

const Appointments = () => {
  const [appointments, setAppointments] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { user } = useAuthContext();

  const fetchAppointments = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/appointments", {
        method: "GET",
        headers: {
          authorization: `Bearer ${user.token}`,
        },
      });
      const json = await res.json();
      setIsLoading(false);
      if (res.ok) {
        console.log("Passes:", json.data);
        setAppointments(json.data);
      }
    } catch (err) {
      setIsLoading(false);
      alert(err.message);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const deleteAppointment = async (id) => {
    if (!confirm("Are you sure, you want to delete this appointment?")) return;
    try {
      const res = await fetch("/api/appointments/" + id, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${user.token}`,
        },
      });
      const json = await res.json();
      if (res.ok) {
        fetchAppointments();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const approveAppointment = async (id) => {
    try {
      const res = await fetch(`/api/appointments/${id}/approve`, {
        method: "PATCH",
        headers: {
          authorization: `Bearer ${user.token}`,
        },
      });
      const json = await res.json();
      if (res.ok) {
        fetchAppointments();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const statusBadge = (status) => {
    switch (status) {
      case "requested":
        return (
          <span className="bg-amber-100 text-amber-600 border border-amber-500 px-3 py-1 text-xs font-medium rounded-2xl">
            Requested
          </span>
        );

      case "approved":
        return (
          <span className="bg-green-100 text-green-600 border border-green-500 px-3 py-1 text-xs font-medium rounded-2xl">
            Approved
          </span>
        );

      case "cancelled":
        return (
          <span className="bg-red-100 text-red-600 border border-red-500 px-3 py-1 text-xs font-medium rounded-2xl">
            Cancelled
          </span>
        );

      default:
        return (
          <span className="bg-zinc-100 text-zinc-600 border border-zinc-500 px-3 py-1 text-xs font-medium rounded-2xl">
            {status}
          </span>
        );
    }
  };

  return (
    <>
      <div className="flex gap-5 justify-between">
        <h1 className="text-3xl font-bold">Appointments</h1>
        <div className="flex items-center justify-end gap-5">
          {appointments && (
            <CSVLink
              className="bg-zinc-500 px-3 py-2 rounded-sm shadow text-white text-sm font-medium"
              data={appointments}
              filename="appointments.csv"
            >
              Export as CSV
            </CSVLink>
          )}
          <Link
            to="create"
            className="bg-zinc-700 text-white text-sm font-semibold px-5 py-3 rounded-lg cursor-pointer active:scale-95 duration-150 shadow-md"
          >
            Create Appointment
          </Link>
        </div>
      </div>
      <div className="my-10">
        {isLoading && <p>Loading...</p>}
        {appointments && (
          <>
            <table className="table-auto rounded-2xl w-full overflow-hidden border-collapse bg-white shadow-md">
              <thead className="bg-zinc-100">
                <tr>
                  <th className="px-5 py-3 text-left">Visitor</th>
                  <th className="px-5 py-3 text-left">Host</th>
                  <th className="px-5 py-3 text-center">Status</th>
                  <th className="px-5 py-3 text-right">Scheduled Checkin</th>
                  <th className="px-5 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr className="border-t border-zinc-200" key={a._id}>
                    {/* <td className="px-5 py-3 text-left text-sm font-stretch-condensed underline">
                      <Link to={`/pass/${p.passCode}`}>#{p.passCode}</Link>
                    </td> */}
                    <td className="px-5 py-3 text-left">
                      <p>{a.visitorId?.name}</p>
                      <p className="text-xs text-zinc-500">
                        {a.visitorId?.email}
                      </p>
                    </td>
                    <td className="px-5 py-3 text-left">
                      <p>{a.hostId?.name}</p>
                      <p className="text-xs text-zinc-500">{a.hostId?.email}</p>
                    </td>
                    <td className="px-5 py-3 text-center">
                      {statusBadge(a.status)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      {format(
                        new Date(a.scheduledCheckin),
                        "dd MMM yyyy, hh:mm a",
                      )}
                    </td>
                    <td className="text-center">
                      <button
                        onClick={() => approveAppointment(a._id)}
                        className="mr-2 bg-green-400 hover:bg-green-500 text-xs font-medium text-white rounded-sm cursor-pointer px-3 py-2"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => deleteAppointment(a._id)}
                        className="bg-red-400 hover:bg-red-500 text-xs font-medium text-white rounded-sm cursor-pointer px-3 py-2"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
        {!appointments?.length && !isLoading && (
          <div className="bg-zinc-100 border border-zinc-500 rounded-xl text-2xl text-center p-10 font-semibold">
            No appointments Found
          </div>
        )}
      </div>
    </>
  );
};

export default Appointments;
