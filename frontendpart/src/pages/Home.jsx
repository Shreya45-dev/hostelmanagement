import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">

      {/* Navbar */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-white/20">
        <h1 className="text-2xl font-bold">🏠 HostelMS</h1>

        <div className="flex gap-4">
          <Link
            to="/user/login"
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700"
          >
            Login
          </Link>
           <Link
            to="/admin/login"
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700"
          >
            Admin Login
          </Link>

          <Link
            to="/user/register"
            className="px-4 py-2 rounded-lg bg-white text-blue-900 font-semibold hover:bg-gray-200"
          >
            Register
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-4 py-20">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to Hostel Management System 🏠
        </h1>

        <p className="text-gray-300 max-w-2xl">
          Manage hostel rooms, students, attendance, mess details and
          complaints all in one place with a simple and smart dashboard.
        </p>

        <div className="mt-6 flex gap-4">
          <Link
            to="/user/register"
            className="px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-700 font-semibold"
          >
            Get Started
          </Link>

          <Link
            to="/user/login"
            className="px-6 py-3 bg-white text-blue-900 rounded-xl hover:bg-gray-200 font-semibold"
          >
            Login Now
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 px-10 pb-20">

        <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
          <h2 className="text-xl font-bold mb-2">🏨 Room Management</h2>
          <p className="text-gray-300">
            Easily manage hostel rooms and student allocation.
          </p>
        </div>

        <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
          <h2 className="text-xl font-bold mb-2">👨‍🎓 Student Records</h2>
          <p className="text-gray-300">
            Keep track of all student details and information.
          </p>
        </div>

        <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
          <h2 className="text-xl font-bold mb-2">🍽️ Mess Management</h2>
          <p className="text-gray-300">
            Manage food plans, attendance and mess schedules.
          </p>
        </div>

      </div>

      {/* Footer */}
      <div className="text-center py-6 border-t border-white/20 text-gray-400">
        © 2026 Hostel Management System | Built for Students
      </div>

    </div>
  );
};

export default Home;