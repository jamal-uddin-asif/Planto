"use client";

import { useEffect } from "react";

const Error = ({ error, retry }) => {
  useEffect(() => {
    console.error(error);
    console.log(error);
  }, [error]);
  return (
    <div className="h-screen flex justify-center items-center">
      <button
        onClick={() => retry()}
        className="bg-green-500  text-center px-4 py-1 rounded-xl"
      >
        Reset
      </button>
    </div>
  );
};

export default Error;
