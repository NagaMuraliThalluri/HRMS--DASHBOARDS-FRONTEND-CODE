import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';

const Dashboard = () => {
  const donutRef = useRef(null);
  const barRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  useEffect(() => {
    new Chart(donutRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Engineering', 'HR', 'Marketing', 'Sales'],
        datasets: [{
          data: [350, 100, 150, 250],
          backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
        }]
      },
      options: {
        plugins: { legend: { position: 'bottom' } },
        cutout: '70%',
      },
    });

    new Chart(barRef.current, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Payroll ($K)',
          data: [180, 195, 200, 210, 225, 240],
          backgroundColor: '#4f46e5',
          borderRadius: 6,
        }]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 50 },
            grid: { color: '#e5e7eb' },
          },
          x: {
            grid: { display: false }
          }
        },
        plugins: { legend: { display: false } }
      },
    });
  }, []);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
        {/* Sidebar */}
        <aside className={`${isSidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 overflow-hidden bg-slate-800 dark:bg-slate-900 text-white flex flex-col`}>
          <div className="p-6 text-2xl font-bold border-b border-slate-700 text-center">
            HRMS Admin
          </div>
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto text-base font-medium">
            {[
              'Dashboard', 'Interview Panel', 'Candidate Management', 'Offer Letter Generator',
              'Joining Formalities', 'Task Management', 'Work Reports', 'Leave Management',
              'Payslip Generator', 'Calendar & Meetings', 'Email Notifications',
              'User Management', 'Role Management'
            ].map((item, idx) => (
              <div
                key={idx}
                className={`px-4 py-2 rounded-lg hover:bg-slate-700 ${
                  item === 'Dashboard' ? 'bg-slate-700' : ''
                }`}
              >
                {item}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-y-auto p-6 space-y-6">
          {/* Top Bar */}
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={toggleSidebar} className="block md:hidden">
                <img
                  src="https://img.icons8.com/ios-filled/50/ffffff/menu--v1.png"
                  alt="menu"
                  className="w-6 h-6 invert dark:invert-0"
                />
              </button>
              <h1 className="text-2xl font-semibold">Welcome, Admin</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm opacity-80">{new Date().toDateString()}</span>
              <button
                onClick={toggleDarkMode}
                className="bg-gray-300 dark:bg-gray-700 px-3 py-1 rounded-md text-sm"
              >
                {darkMode ? '🌙 Dark' : '☀️ Light'}
              </button>
            </div>
          </header>

          {/* Metric Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard title="Total Employees" value="850" color="indigo" />
            <MetricCard title="Departments" value="12" color="yellow" />
            <MetricCard title="Pending Leaves" value="18" color="red" />
            <MetricCard title="Monthly Payroll" value="$240K" color="green" />
          </section>

          {/* Charts Section */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartBox title="Employees by Department">
              <canvas ref={donutRef} />
            </ChartBox>
            <ChartBox title="Monthly Payroll Trend">
              <canvas ref={barRef} />
            </ChartBox>
          </section>
        </main>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, color }) => {
  const colorMap = {
    indigo: 'bg-indigo-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
    green: 'bg-green-500',
  };

  return (
    <div className={`${colorMap[color]} text-white p-5 rounded-xl shadow-md`}>
      <h3 className="text-lg font-medium">{title}</h3>
      <div className="text-2xl font-bold mt-1">{value}</div>
    </div>
  );
};

const ChartBox = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md">
    <h4 className="text-md font-semibold mb-3">{title}</h4>
    {children}
  </div>
);

export default Dashboard;
