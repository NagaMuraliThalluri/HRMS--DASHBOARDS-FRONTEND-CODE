import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import HrDashboard from "./components/HrDashboard";
import WorkReports from "./components/workreports";
import EmployeeDashboard from "./components/EmployeeDashboard";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />

        {/* HR Dashboard layout with nested routes */}
        <Route path="/HrDashboard" element={<HrDashboard />}/>
        <Route path="/work-reports" element={<WorkReports />} />
        <Route path="/employeeDashboard" element={<EmployeeDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
