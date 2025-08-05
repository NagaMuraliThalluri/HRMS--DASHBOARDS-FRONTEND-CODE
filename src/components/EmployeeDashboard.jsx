import React, { useState } from 'react';
import {
  FaBars, FaUser, FaFileUpload, FaTasks, FaCalendarAlt,
  FaPlane, FaDownload, FaVideo, FaBell, FaSignOutAlt
} from 'react-icons/fa';

const navItems = [
  { icon: FaUser, label: 'View Own Activity', description: 'Track your HR history and status.' },
  { icon: FaFileUpload, label: 'Upload Documents', description: 'Submit your files safely and securely.' },
  { icon: FaTasks, label: 'Update Status', description: 'Check off tasks and track progress.' },
  { icon: FaCalendarAlt, label: 'Daily/Weekly Reports', description: 'Submit regular performance reports.' },
  { icon: FaPlane, label: 'Apply for Leave', description: 'Submit a leave request or track leave history.' },
  { icon: FaDownload, label: 'Reports', description: 'View and download performance reports.' },
  { icon: FaVideo, label: 'Meeting Invites', description: 'Access upcoming video meetings.' },
  { icon: FaBell, label: 'Notifications', description: 'View system updates and alerts.' },
];

export default function EmployeeDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    alert('Logged out!');
    // Add your real logout logic here
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 font-inter">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-blue-900 text-white transition-all duration-300 flex flex-col justify-between shadow-lg`}
      >
        <div>
          <div className="flex items-center justify-between p-4 border-b border-blue-800">
            {sidebarOpen && <h2 className="text-xl font-bold">Employee Panel</h2>}
            <button
              className="text-white text-xl"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <FaBars />
            </button>
          </div>

          <nav className="p-2 space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-700 scrollbar-track-blue-800">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 hover:bg-blue-800 rounded-lg cursor-pointer transition-all"
              >
                <item.icon className="text-lg" />
                {sidebarOpen && (
                  <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-blue-800">
          <button
            onClick={handleLogout}
            className="flex items-center w-full gap-4 p-2 text-sm hover:bg-red-600 hover:text-white rounded-lg transition-all"
          >
            <FaSignOutAlt />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto bg-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-900">Welcome, Employee</h1>
          <p className="text-sm text-gray-500">Monday, July 28, 2025</p> {/* Optionally dynamic */}
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {navItems.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border border-gray-200"
            >
              <div className="flex flex-col items-center text-center">
                <item.icon className="text-sky-600 text-4xl mb-2" />
                <h3 className="mt-2 font-semibold text-lg text-blue-900">{item.label}</h3>
                <p className="mt-1 text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
