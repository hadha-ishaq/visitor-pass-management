import React, { useState } from "react";
import { useLogin } from "../../hooks";
import { Link } from "react-router-dom";

const LoginForm = () => {
  // const [loginType, setLoginType] = useState("user");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading, error, success } = useLogin();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);

    if (success) {
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="bg-white p-7 rounded-xl max-w-xl mx-auto my-10 shadow-md">
      {/* <div className="grid grid-cols-2 gap-5 border-b border-zinc-300 pb-5">
        <button
          onClick={() => setLoginType("user")}
          className={`border-2 ${loginType === "user" ? " border-zinc-700" : "border-white"} font-semibold text-lg rounded-xl px-5 py-3 text-center duration-150 active:scale-95 cursor-pointer`}
        >
          Visitor Login
        </button>
        <button
          onClick={() => setLoginType("agency")}
          className={`border-2 ${loginType === "agency" ? "border-zinc-700" : "border-white"} font-semibold text-lg rounded-xl px-5 py-3 text-center duration-150 active:scale-95 cursor-pointer`}
        >
          Agency Login
        </button>
      </div> */}
      <form
        className="my-5 flex flex-col gap-5"
        onSubmit={(e) => handleSubmit(e)}
      >
        <h2 className="text-3xl font-bold mb-5">Login</h2>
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
        {error && (
          <div className="bg-red-100 text-red-500 font-medium text-lg p-3 rounded-lg border border-red-500">
            {error}
          </div>
        )}

        {!error && success && (
          <div className="bg-green-100 text-green-600 font-medium text-lg p-3 rounded-lg border border-green-600">
            Logged in successfully
          </div>
        )}

        <button className="bg-zinc-700 text-white font-semibold text-lg rounded-2xl px-5 py-3 text-center duration-150 active:scale-95 cursor-pointer">
          Login
        </button>
        <Link to="/register" className="text-lg font-semibold mx-2 underline">Register as an Agency</Link>
      </form>
    </div>
  );
};

export default LoginForm;
