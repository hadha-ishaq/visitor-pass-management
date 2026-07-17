import React, { useEffect, useState } from "react";
import useAuthContext from "../../hooks/useAuthContext";
import useCreateUser from "../../hooks/useCreateUser";

const CreateAppointmentForm = () => {
  const [hosts, setHosts] = useState(null);
  const [hostId, setHostId] = useState("");

  const [visitors, setVisitors] = useState(null);
  const [visitorId, setVisitorId] = useState("");

  const [scheduledCheckin, setsCheduledCheckin] = useState("");

  const { user } = useAuthContext();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const getHosts = async () => {
    const fetchHost = await fetch("/api/users", {
      headers: {
        authorization: `Bearer ${user.token}`,
      },
    });
    const json = await fetchHost.json();
    if (json.success) {
      setHosts(json.data);
      setHostId(json.data?.[0]._id);
    }
  };

  const getVisitors = async () => {
    const fetchVisitors = await fetch("/api/users?role=visitor", {
      headers: {
        authorization: `Bearer ${user.token}`,
      },
    });
    const json = await fetchVisitors.json();
    if (json.success) {
      setVisitors(json.data);
      setVisitorId(json.data?.[0]._id);
    }
  };

  useEffect(() => {
    getHosts();

    getVisitors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const apiRes = await fetch("/api/appointments", {
        method: "POST",
        body: JSON.stringify({ hostId, visitorId, scheduledCheckin }),
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${user.token}`,
        },
      });
      const json = await apiRes.json();
      if (json.success) {
        setIsLoading(false);
        setSuccess(true);
      } else {
        setError(json.message);
        setIsLoading(false);
      }
    } catch (err) {
      setIsLoading(false);
      setError(err.message);
    }
  };

  useEffect(() => {
    if (success) {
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
            Select Host
          </label>
          <select
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setHostId(e.target.value)}
          >
            {hosts &&
              hosts.map((h) => (
                <option key={h._id} value={h._id}>
                  {h.name}
                </option>
              ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Select Visitor
          </label>
          <select
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setVisitorId(e.target.value)}
          >
            {visitors &&
              visitors.map((v) => (
                <option key={v._id} value={v._id}>
                  {v.name}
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

export default CreateAppointmentForm;
