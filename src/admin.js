// admin.jsx
import React, { useEffect } from 'react';
import Chart from 'chart.js/auto';
import './admin.css'; // Optional: Only if you want to use any custom CSS

const AdminDashboard = () => {
  useEffect(() => {
    document.getElementById("dateDisplay").innerText = new Date().toDateString();

    new Chart(document.getElementById("donutChart"), {
      type: 'doughnut',
      data: {
        labels: ['Engineering', 'HR', 'Marketing', 'Sales'],
        datasets: [
          {
            data: [350, 100, 150, 250],
            backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
          }
        ]
      },
      options: {
        plugins: {
          legend: { position: 'bottom' }
        },
        cutout: '65%'
      }
    });

    new Chart(document.getElementById("barChart"), {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Payroll ($K)',
            data: [180, 195, 200, 210, 225, 240],
            backgroundColor: '#4f46e5'
          }
        ]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 50 }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }, []);

  const toggleSidebar = () => {
    document.getElementById('sidebar').classList.toggle('hidden');
  };

  return (
    <div className="flex">
      <div id="sidebar" className="w-[350px] h-screen bg-slate-800 text-white p-5 flex flex-col overflow-y-auto transition-transform duration-300 ease-in-out shadow-lg hidden md:block">
        <h2 className="text-center text-2xl font-semibold mb-8">HRMS Admin</h2>
        <ul className="space-y-2 text-lg font-medium">
          <li className="bg-slate-700 p-3 rounded-md">Dashboard</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Interview Panel</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Candidate Management</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Offer Letter Generator</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Joining Formalities</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Task Management</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Work Reports</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Leave Management</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Payslip Generator</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Calendar & Meetings</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Email Notifications</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">User Management</li>
          <li className="hover:bg-slate-700 p-3 rounded-md">Role Management</li>
        </ul>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <img
            src="https://img.icons8.com/ios-filled/50/000000/menu--v1.png"
            alt="menu"
            className="w-7 h-7 cursor-pointer md:hidden"
            onClick={toggleSidebar}
          />
          <h1 className="text-xl font-bold">Welcome, Admin</h1>
          <div id="dateDisplay" className="text-gray-500 text-sm"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-500 text-white p-5 rounded-xl shadow-md">
            <h3 className="text-base font-semibold mb-2">Total Employees</h3>
            <span className="text-2xl font-bold">850</span>
          </div>
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-white p-5 rounded-xl shadow-md">
            <h3 className="text-base font-semibold mb-2">Departments</h3>
            <span className="text-2xl font-bold">12</span>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-700 text-white p-5 rounded-xl shadow-md">
            <h3 className="text-base font-semibold mb-2">Pending Leaves</h3>
            <span className="text-2xl font-bold">18</span>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-green-600 text-white p-5 rounded-xl shadow-md">
            <h3 className="text-base font-semibold mb-2">Monthly Payroll</h3>
            <span className="text-2xl font-bold">$240K</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-5">
          <div className="bg-white p-4 rounded-xl shadow-md w-full lg:w-1/2">
            <h4 className="font-semibold text-sm mb-3">Employees by Department</h4>
            <canvas id="donutChart" width="200" height="200"></canvas>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md w-full lg:w-1/2">
            <h4 className="font-semibold text-sm mb-3">Monthly Payroll Trend</h4>
            <canvas id="barChart" width="200" height="200"></canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
