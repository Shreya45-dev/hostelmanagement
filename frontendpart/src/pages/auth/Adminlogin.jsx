import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Adminlogin = () => {
        const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandle = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:3000/api/admin/login",
        { email, password },
        { withCredentials: true }
      );

      navigate("/room/manage");
    } catch (error) {
      console.log(error);
      alert("Login failed ❌");
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-[420px] border border-white/20">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🏨</div>
          <h1 className="text-3xl font-bold text-white">
            Hostel Management
          </h1>
          <p className="text-gray-200 text-sm mt-2">
            Sign in to manage rooms, students & records
          </p>
        </div>

        <form onSubmit={submitHandle} className="flex flex-col gap-4">
          
          {/* Email */}
          <div>
            <label className="text-white font-semibold">
              Hostel Email
            </label>
            <input
              type="email"
              placeholder="Enter your hostel email"
              className="mt-2 w-full p-3 rounded-xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-white font-semibold">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="mt-2 w-full p-3 rounded-xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Register */}
          <p className="text-white text-sm text-center">
            New Student?{" "}
            <Link
              to="/user/register"
              className="text-yellow-300 font-semibold hover:underline"
            >
              Register Here
            </Link>
          </p>

          {/* Login Button */}
          <button
            type="submit"
            className="bg-white text-blue-800 font-bold py-3 rounded-xl hover:bg-blue-100 transition duration-300 shadow-lg"
          >
            Login to Hostel Portal 🚀
          </button>
        </form>
      </div>
    </div>
  );
};












export default Adminlogin