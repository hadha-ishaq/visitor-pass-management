import React from "react";
import { Link } from "react-router-dom";

const Visitors = () => {
  return (
    <>
      <div className="flex gap-5 justify-between">
        <h1 className="text-3xl font-bold">Visitors</h1>
        <Link
          to="create"
          className="bg-zinc-700 text-white text-sm font-semibold px-5 py-3 rounded-lg cursor-pointer active:scale-95 duration-150 shadow-md"
        >
          Add New
        </Link>
      </div>
    </>
  );
};

export default Visitors;
