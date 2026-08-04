import HeaderBar from "../components/header/header";
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/navbar";
import Sidebar from "../components/sidebar/sidebar";

const AppLayout = () => {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-100">
      
      <Navbar />

      <Sidebar />

      <HeaderBar />
      <main
        className="
          fixed
          top-[70px]
          left-16
          right-0
          bottom-0
          overflow-y-auto
          bg-gray-100
          p-6
        "
      >
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;