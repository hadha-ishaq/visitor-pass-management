import React, { useEffect, useState } from "react";
import useCreatePass from "../../hooks/useCreatePass";
import useCreateUser from "../../hooks/useCreateUser";

const AddFrontdeskForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { isLoading, error, success, createUser } = useCreateUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    createUser(name, email, password, confirmPassword, "frontdesk");
  };

  useEffect(() => {
    if (success) {
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    }
  }, [success]);
  return (
    <div className="bg-white p-7 rounded-xl max-w-xl mx-auto my-10 shadow-md">
      <form
        className="my-5 flex flex-col gap-5"
        onSubmit={(e) => handleSubmit(e)}
      >
        <h2 className="text-3xl font-bold mb-5">
          Add New Frontdesk / Security
        </h2>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Employee Name
          </label>
          <input
            type="text"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Employee Email
          </label>
          <input
            type="email"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Password
          </label>
          <input
            type="text"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Confirm Password
          </label>
          <input
            type="text"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setConfirmPassword(e.target.value)}
            value={confirmPassword}
          />
        </div>
        {error && (
          <div className="bg-red-100 text-red-500 font-medium text-lg p-3 rounded-lg border border-red-500">
            {error}
          </div>
        )}

        {!error && success && (
          <div className="bg-green-100 text-green-600 font-medium text-lg p-3 rounded-lg border border-green-500">
            Frontdesk user added successfully.
          </div>
        )}

        <button
          disabled={isLoading}
          className="bg-zinc-700 text-white font-semibold text-lg rounded-2xl px-5 py-3 text-center duration-150 active:scale-95 cursor-pointer"
        >
          Add Frontdesk User
        </button>
      </form>
    </div>
  );
};

export default AddFrontdeskForm;
