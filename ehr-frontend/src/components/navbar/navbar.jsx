import React from "react";

const Navbar = () => {
  return (
    <header
      className="
        fixed
        top-0
        left-0
        right-0
        h-[70px]
        bg-white
        border-b
        border-gray-200
        shadow-sm
        flex
        items-center
        px-6
        z-[60]
      "
    >
      <h1 className="text-xl font-bold text-teal-700">
        EHR System
      </h1>

      <div className="ml-auto flex items-center gap-4">
        <span className="text-gray-600">Dr. Smith</span>

        <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center">
          👤
        </div>
      </div>
    </header>
  );
};

export default Navbar;