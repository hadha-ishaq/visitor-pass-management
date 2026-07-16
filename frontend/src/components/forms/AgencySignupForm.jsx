import React, { useEffect, useState } from "react";
import { useAgencySignup } from "../../hooks";
import { Link } from "react-router-dom";

const AgencySignupForm = () => {
  const [agencyName, setAgencyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { isLoading, error, success, signup } = useAgencySignup();

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(agencyName, email, password, confirmPassword);
  };

  useEffect(() => {
    if (success) {
      setAgencyName("");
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
        <h2 className="text-3xl font-bold mb-5">Agency Registration</h2>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Agency Name
          </label>
          <input
            type="text"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setAgencyName(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Email
          </label>
          <input
            type="email"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Password
          </label>
          <input
            type="password"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setPassword(e.target.value)}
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
          />
        </div>
        {error && (
          <div className="bg-red-100 text-red-500 font-medium text-lg p-3 rounded-lg border border-red-500">
            {error}
          </div>
        )}

        {!error && success && (
          <div className="bg-green-100 text-green-600 font-medium text-lg p-3 rounded-lg border border-green-500">
            Agenecy registration successful.
          </div>
        )}

        <button
          disabled={isLoading}
          className="bg-zinc-700 text-white font-semibold text-lg rounded-2xl px-5 py-3 text-center duration-150 active:scale-95 cursor-pointer"
        >
          Register as an Agency
        </button>
        <Link to="/login" className="text-lg font-semibold mx-2 underline">
          Login Now
        </Link>
      </form>
    </div>
  );
};

export default AgencySignupForm;
