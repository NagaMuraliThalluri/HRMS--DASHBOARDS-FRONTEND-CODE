import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import {
  FaFacebook,
  FaGoogle,
  FaGithub,
  FaInstagram,
  FaSignInAlt,
} from "react-icons/fa";



const LoginPage = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

    if (!userId.trim()) return setError("Please enter your User ID.");
    if (!password) return setError("Please enter your password.");

  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      userId,
      password
    });

  const data = response.data; // ✅ This defines `data` correctly

    if (data.token) {
      const role = data.role;
      const dashboard = data.dashboard;

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', role);

      console.log("Navigating to:", dashboard); // Optional debug log
      navigate(dashboard); // ✅ redirect based on backend path
    } else {
      alert(data.message || "Login failed");
    }
  } catch (error) {
    console.error("Login failed:", error);
    alert(error?.response?.data?.message || "Server error");
  }
};
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-photo/group-people-working-out-business-plan-office_1303-15866.jpg?w=1380&t=st=1692612712~exp=1692613312~hmac=99054d87fc8e94c29158b0fa4058a9a9a2d14db9ce1e25744ec0887e181e747c')",
      }}
    >
      {/* Dark blur overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-0" />

      {/* Login card */}
      <div className="relative z-10 bg-white/95 rounded-xl shadow-lg px-8 py-6 w-[350px] sm:w-[380px] text-center space-y-5">
        <img
          src="https://aysqo.com/images/logo.png"
          alt="AYSQOAT Logo"
          className="w-36 mx-auto"
        />
        <h2 className="text-xl font-bold text-gray-800">HRMS Login</h2>

        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={handleLogin}
          className="w-full py-2 text-white bg-indigo-600 hover:bg-indigo-700 rounded-md text-sm font-semibold flex justify-center items-center gap-2"
        >
          Login <FaSignInAlt />
        </button>

        {error && (
          <div className="text-red-600 font-medium text-sm">{error}</div>
        )}

        <div className="text-sm text-slate-500">
          Forgot your password?{" "}
          <a href="#" className="text-indigo-600 font-semibold hover:underline">
            Click here
          </a>
        </div>

        <div className="pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-2">Or login with</p>
          <div className="flex justify-center space-x-4 text-xl">
            <FaFacebook className="text-[#1877F2] hover:scale-110 cursor-pointer transition-transform" />
            <FaGoogle className="text-[#DB4437] hover:scale-110 cursor-pointer transition-transform" />
            <FaGithub className="text-[#333333] hover:scale-110 cursor-pointer transition-transform" />
            <FaInstagram className="text-[#E4405F] hover:scale-110 cursor-pointer transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
