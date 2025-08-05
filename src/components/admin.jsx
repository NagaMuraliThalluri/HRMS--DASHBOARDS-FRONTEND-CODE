


import React, { useEffect } from "react";
import Chart from "chart.js/auto";

const AdminDashboard = () => {
  useEffect(() => {
    document.getElementById("dateDisplay").innerText = new Date().toDateString();

    new Chart(document.getElementById("donutChart"), {
      type: "doughnut",
      data: {
        labels: ["Engineering", "HR", "Marketing", "Sales"],
        datasets: [
          {
            data: [350, 100, 150, 250],
            backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
          },
        ],
      },
      options: {
        plugins: {
          legend: { position: "bottom" },
        },
        cutout: "65%",
      },
    });

    new Chart(document.getElementById("barChart"), {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Payroll ($K)",
            data: [180, 195, 200, 210, 225, 240],
            backgroundColor: "#4f46e5",
          },
        ],
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 50 },
          },
        },
        plugins: {
          legend: { display: false },
        },
      },
    });
  }, []);

  const toggleSidebar = () => {
    document.getElementById("sidebar").classList.toggle("-translate-x-full");
  };

  return (
    <div className="flex font-['Inter'] bg-[#f4f6fa] text-[#333]">
      <div
        id="sidebar"
        className="w-[350px] bg-[#1e293b] text-white h-screen p-5 flex flex-col overflow-y-auto shadow-lg transform transition-transform duration-300 -translate-x-full md:translate-x-0 fixed md:relative z-10"
      >
        <h2 className="text-center mb-6 text-2xl font-semibold tracking-wide">
          HRMS Admin
        </h2>
        <ul className="space-y-2 text-lg font-medium">
          {[
            "Dashboard",
            "Interview Panel",
            "Candidate Management",
            "Offer Letter Generator",
            "Joining Formalities",
            "Task Management",
            "Work Reports",
            "Leave Management",
            "Payslip Generator",
            "Calendar & Meetings",
            "Email Notifications",
            "User Management",
            "Role Management",
          ].map((item, index) => (
            <li
              key={index}
              className={`px-4 py-3 rounded hover:bg-[#334155] cursor-pointer ${
                index === 0 ? "bg-[#334155]" : ""
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-1 md:ml-[350px] p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <img
            src="https://img.icons8.com/ios-filled/50/000000/menu--v1.png"
            alt="menu"
            className="w-7 h-7 cursor-pointer md:hidden"
            onClick={toggleSidebar}
          />
          <h1 className="text-xl font-bold">Welcome, Admin</h1>
          <div id="dateDisplay" className="text-sm" />
        </div>

        <div className="flex flex-wrap gap-5 mb-8">
          <div className="flex-1 min-w-[220px] p-5 rounded-xl text-white bg-gradient-to-br from-indigo-600 to-blue-500 shadow">
            <h3 className="text-lg font-semibold mb-2">Total Employees</h3>
            <span className="text-2xl font-bold">850</span>
          </div>
          <div className="flex-1 min-w-[220px] p-5 rounded-xl text-white bg-gradient-to-br from-yellow-400 to-yellow-600 shadow">
            <h3 className="text-lg font-semibold mb-2">Departments</h3>
            <span className="text-2xl font-bold">12</span>
          </div>
          <div className="flex-1 min-w-[220px] p-5 rounded-xl text-white bg-gradient-to-br from-red-500 to-red-700 shadow">
            <h3 className="text-lg font-semibold mb-2">Pending Leaves</h3>
            <span className="text-2xl font-bold">18</span>
          </div>
          <div className="flex-1 min-w-[220px] p-5 rounded-xl text-white bg-gradient-to-br from-green-500 to-green-700 shadow">
            <h3 className="text-lg font-semibold mb-2">Monthly Payroll</h3>
            <span className="text-2xl font-bold">$240K</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-5">
          <div className="bg-white p-5 rounded-xl shadow flex-1">
            <h4 className="mb-3 text-base font-semibold">Employees by Department</h4>
            <canvas id="donutChart" width="200" height="200"></canvas>
          </div>
          <div className="bg-white p-5 rounded-xl shadow flex-1">
            <h4 className="mb-3 text-base font-semibold">Monthly Payroll Trend</h4>
            <canvas id="barChart" width="200" height="200"></canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
