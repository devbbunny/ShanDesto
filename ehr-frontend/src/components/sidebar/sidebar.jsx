import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiHeart,
  FiUsers,
  FiCalendar,
  FiSettings,
} from "react-icons/fi";

const navItems = [
  { to: "/", icon: FiHome, label: "Dashboard" },
  { to: "/patient", icon: FiUsers, label: "Patients" },
  // { to: "/", icon: FiCalendar, label: "Appointments" },
//   { to: "/patients", icon: FiUsers, label: "Patients" },
//   { to: "/vitals", icon: FiHeart, label: "Vitals" },
//   { to: "/appointments", icon: FiCalendar, label: "Appointments" },
//   { to: "/settings", icon: FiSettings, label: "Settings" },
];

const Sidebar = () => {
  return (
    <aside
      className="
        group
        fixed
        top-[70px]
        left-0
        h-[calc(100vh-70px)]
        w-16
        hover:w-56
        bg-white
        border-r
        border-gray-200
        shadow-lg
        transition-all
        duration-300
        ease-in-out
        overflow-hidden
        z-50
      "
    >
      <nav className="py-4">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-4 px-5 py-3 my-1 transition-all duration-200
              ${
                isActive
                  ? "bg-teal-100 text-teal-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <Icon className="text-xl min-w-[20px]" />

            <span
              className="
                whitespace-nowrap
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-300
              "
            >
              {label}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;