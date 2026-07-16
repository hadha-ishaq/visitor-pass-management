import React from "react";
import { PassCard } from "../components";

const VisitorHome = () => {
  return (
    <>
      <h1 className="text-3xl font-bold text-center p-5">My Passes</h1>
      <div className="flex gap-5 my-10 px-5">
        <PassCard />
      </div>
    </>
  );
};

export default VisitorHome;
