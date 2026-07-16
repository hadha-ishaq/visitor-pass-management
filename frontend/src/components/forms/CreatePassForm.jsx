import React, { useEffect, useState } from "react";
import useCreatePass from "../../hooks/useCreatePass";
import useAuthContext from "../../hooks/useAuthContext";

const CreatePassForm = () => {
  const [visitorName, setVisitorName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [hostId, setHostId] = useState("");
  const [scheduledCheckin, setsCheduledCheckin] = useState("");
  const [users, setUsers] = useState([]);

  const { user } = useAuthContext();

  const { isLoading, error, success, createPass } = useCreatePass();

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("/api/users", {
        method: "GET",
        headers: {
          authorization: `Bearer ${user.token}`,
        },
      });
      const json = await res.json();
      if (json.success) {
        setUsers(json.data);
        setHostId(json.data[0]._id);
      }
    };
    fetchUsers();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    createPass(visitorName, visitorEmail, hostId, scheduledCheckin);
  };

  useEffect(() => {
    if (success) {
      setVisitorName("");
      setVisitorEmail("");
      setHostId("");
      setsCheduledCheckin("");
    }
  }, [success]);

  return (
    <div className="bg-white p-7 rounded-xl max-w-xl mx-auto my-10 shadow-md">
      <form
        className="my-5 flex flex-col gap-5"
        onSubmit={(e) => handleSubmit(e)}
      >
        <h2 className="text-3xl font-bold mb-5">Create Visitor Pass</h2>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Visitor Name
          </label>
          <input
            type="text"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setVisitorName(e.target.value)}
            value={visitorName}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Visitor Email
          </label>
          <input
            type="email"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setVisitorEmail(e.target.value)}
            value={visitorEmail}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Select Host
          </label>
          <select
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setHostId(e.target.value)}
          >
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Schedule Checkin
          </label>
          <input
            type="datetime-local"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setsCheduledCheckin(e.target.value)}
            value={scheduledCheckin}
          />
        </div>
        {isLoading && <p className="text-lg p-3 font-semibold">Loading...</p>}
        {error && (
          <div className="bg-red-100 text-red-500 font-medium text-lg p-3 rounded-lg border border-red-500">
            {error}
          </div>
        )}

        {!error && success && (
          <div className="bg-green-100 text-green-600 font-medium text-lg p-3 rounded-lg border border-green-500">
            Visitor pass create successfully.
          </div>
        )}

        <button
          disabled={isLoading}
          className="bg-zinc-700 text-white font-semibold text-lg rounded-2xl px-5 py-3 text-center duration-150 active:scale-95 cursor-pointer"
        >
          Create Pass
        </button>
      </form>
    </div>
  );
};

export default CreatePassForm;
