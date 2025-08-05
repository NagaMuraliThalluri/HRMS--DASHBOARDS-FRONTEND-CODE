// src/components/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginForm from "./LoginForm";
import AdminHome from "./AdminHome";
import EmployeeDashboard from "./EmployeeDashboard";

import HrDashboard from "./HrDashboard";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/adminDashboard" element={<AdminHome />} />
        <Route path="/employeeDashboard" element={<EmployeeDashboard />} />
        <Route path="/HrDashboard" element={<HrDashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
