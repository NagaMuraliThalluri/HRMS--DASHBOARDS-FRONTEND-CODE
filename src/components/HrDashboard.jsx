// src/components/HrDashboard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import {
  FaUserPlus,
  FaFileAlt,
  FaClipboardCheck,
  FaTasks,
  FaFileSignature,
  FaUserClock,
  FaMoneyCheckAlt,
  FaCalendarAlt,
  FaEnvelopeOpenText,
  FaSignOutAlt,
} from "react-icons/fa";

const features = [
  {
    title: "Candidate Management",
    path: "/candidate-management",
    icon: <FaUserPlus className="text-white text-3xl" />,
    color: "bg-gradient-to-br from-blue-600 to-blue-800",
  },
  {
    title: "Offer Letter Generator",
    path: "/offer-letter",
    icon: <FaFileAlt className="text-white text-3xl" />,
    color: "bg-gradient-to-br from-green-600 to-green-800",
  },
  {
    title: "Joining Formalities",
    path: "/joining-formalities",
    icon: <FaClipboardCheck className="text-white text-3xl" />,
    color: "bg-gradient-to-br from-purple-600 to-purple-800",
  },
  {
    title: "Task Management",
    path: "/task-management",
    icon: <FaTasks className="text-white text-3xl" />,
    color: "bg-gradient-to-br from-yellow-500 to-yellow-700",
  },
  {
    title: "Work Reports",
    path: "/workreports",
    icon: <FaFileSignature className="text-white text-3xl" />,
    color: "bg-gradient-to-br from-pink-600 to-pink-800",
  },
  {
    title: "Leave Management",
    path: "/leave-management",
    icon: <FaUserClock className="text-white text-3xl" />,
    color: "bg-gradient-to-br from-red-600 to-red-800",
  },
  {
    title: "Payslip Generator",
    path: "/payslip-generator",
    icon: <FaMoneyCheckAlt className="text-white text-3xl" />,
    color: "bg-gradient-to-br from-indigo-600 to-indigo-800",
  },
  {
    title: "Calendar & Meetings",
    path: "/calendar-meetings",
    icon: <FaCalendarAlt className="text-white text-3xl" />,
    color: "bg-gradient-to-br from-teal-600 to-teal-800",
  },
  {
    title: "Email Notifications",
    path: "/email-notifications",
    icon: <FaEnvelopeOpenText className="text-white text-3xl" />,
    color: "bg-gradient-to-br from-orange-600 to-orange-800",
  },
];

const HrDashboard = () => {
  const handleLogout = () => {
    alert("Logging out...");
  };

  return (
    <div
      className="flex min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1581090700227-1e8eab6b1032?auto=format&fit=crop&w=1950&q=80)',
      }}
    >
      {/* Sidebar */}
      <aside className="w-64 bg-white bg-opacity-80 shadow-xl hidden md:flex flex-col p-6 border-r justify-between backdrop-blur-md">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-8">HRMS Dashboard</h2>
          <nav className="space-y-4">
            {features.map((item, index) => (
              <a
                href={item.path}
                key={index}
                className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition font-medium"
              >
                <span className={`p-2 rounded-lg ${item.color}`}>{item.icon}</span>
                <span className="text-sm">{item.title}</span>
              </a>
            ))}
          </nav>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 text-red-600 hover:text-red-800 text-sm mt-6"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-white bg-opacity-80 p-8 overflow-y-auto backdrop-blur-md">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-800">Welcome HR</h1>
            <p className="text-gray-600 text-md mt-1">
              Manage all employee operations, documents, tasks and communication centrally.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 text-sm text-red-900 hover:text-red-1200 md:hidden"
          >
            <FaSignOutAlt className="text-lg" />
            <span>Logout</span>
          </button>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <a
              key={index}
              href={feature.path}
              className={`rounded-2xl p-6 ${feature.color} text-white shadow-xl hover:scale-105 transform transition duration-300 block backdrop-blur-sm bg-opacity-90`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-xl font-semibold">{feature.title}</div>
                {feature.icon}
              </div>
              <p className="text-sm opacity-90">Click to manage {feature.title.toLowerCase()}.</p>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
};

export default HrDashboard;
