import React from "react";

const Spinner = () => {
  return (
    <div className="flex-col gap-4 w-full flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-transparent text-blue-400 animate-spin flex items-center justify-center border-t-blue-400 rounded-full">
        <div className="w-8 h-8 border-2 border-transparent text-red-400 animate-spin flex items-center justify-center border-t-red-400 rounded-full" />
      </div>
    </div>
  );
};

export default Spinner;
