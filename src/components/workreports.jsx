// src/components/WorkReports.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const tabs = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Add Employee", path: "/add-employee" },
  { name: "Offer Letters", path: "/offer-letters" },
  { name: "Joining Formalities", path: "/joining-formalities" },
  { name: "Tasks", path: "/tasks" },
  { name: "Work Reports", path: "/work-reports" },
  { name: "Leaves", path: "/leaves" },
];

const WorkReports = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-md">
        <nav className="flex overflow-x-auto whitespace-nowrap border-b">
          {tabs.map((tab) => (
            <NavLink
              key={tab.name}
              to={tab.path}
              className={({ isActive }) =>
                `px-6 py-3 text-sm font-medium ${
                  isActive
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-500"
                }`
              }
            >
              {tab.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">Employee Work Reports</h1>
        <p className="text-gray-600">
          Here you can view and manage all submitted employee work reports.
        </p>

        {/* Replace below with your actual work report content */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Work report data will be shown here.</p>
        </div>
      </div>
    </div>
  );
};

export default WorkReports;
