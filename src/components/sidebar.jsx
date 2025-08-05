// src/components/sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaClipboardCheck, FaSignOutAlt } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-60 bg-white min-h-screen border-r p-4">
      <h2 className="text-xl font-bold mb-6">HRMS Dashboard</h2>
      <ul className="space-y-4">
        <li>
          <Link to="/hr/workreports" className="flex items-center text-pink-600 hover:underline">
            <FaClipboardCheck className="mr-2" />
            Work Reports
          </Link>
        </li>
        {/* Add more links like /hr/taskmanagement, etc. */}
        <li>
          <Link to="/" className="text-red-500 flex items-center">
            <FaSignOutAlt className="mr-2" />
            Logout
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
