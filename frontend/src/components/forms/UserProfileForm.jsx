import React, { useState } from "react";

const UserProfileForm = () => {
  return (
    <div className="bg-white p-7 rounded-xl max-w-xl mx-auto my-10 shadow-md">
      <div className="border-b border-zinc-300 pb-5">
        <h4 className="text-2xl font-medium text-center">Edit Profile</h4>
      </div>
      <form className="my-5 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Full Name
          </label>
          <input
            type="text"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Email
          </label>
          <input
            type="email"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Password
          </label>
          <input
            type="password"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="text-sm font-medium">
            Confirm Password
          </label>
          <input
            type="text"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
          />
        </div>
        {/* <div className="bg-red-100 text-red-500 font-medium text-lg p-3 rounded-lg border border-red-500">
          lorem5
        </div> */}
        <button className="bg-zinc-700 text-white font-semibold text-lg rounded-2xl px-5 py-3 text-center duration-150 active:scale-95 cursor-pointer">
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default UserProfileForm;
