import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom"

const AdminRegister = () => {
  const navigate = useNavigate()

  const [first, setfirst] = useState("")
  const [second, setsecond] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const [hello, sethello] = useState(false)
  const [phonenumber, setphonenumber] = useState("")
  const [errorMsg, setErrorMsg] = useState("");

  const submithandler = async (e) => {
    e.preventDefault()
try{
    const response = await axios.post(
      "http://localhost:3000/api/admin/register",
      {
        fullName: first + " " + second,
        email,
        password,
        phonenumber
      },
      {
        withCredentials: true
      }
    )

    console.log(response.data)
    navigate("/admin/login")
  }
  catch (error) {
  console.log(error);
  console.log(error.response)
   console.log("ERROR:", error);
    console.log("STATUS:", error.response?.status);
    console.log("DATA:", error.response?.data);

  }}
  return (
    <>
      <div className="flex justify-center items-center min-h-screen w-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">

        <div className="w-[350px] md:w-[500px] rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl p-6">

          <div className="text-center mb-6">
            <h1 className="text-5xl">🏠</h1>
            <h1 className="text-3xl font-bold text-white mt-2">
              Hostel Management System
            </h1>
            <p className="text-gray-300 mt-2">
              Student Registration Portal
            </p>
          </div>

          <form onSubmit={submithandler}>

            <h1 className="font-semibold text-white mb-1">
              First Name
            </h1>
            <input
              type="text"
              className="bg-white/90 w-full p-3 rounded-xl mb-3 outline-none"
              value={first}
              onChange={(e) => setfirst(e.target.value)}
            />

            <h1 className="font-semibold text-white mb-1">
              Last Name
            </h1>
            <input
              type="text"
              className="bg-white/90 w-full p-3 rounded-xl mb-3 outline-none"
              value={second}
              onChange={(e) => setsecond(e.target.value)}
            />

            <h1 className="font-semibold text-white mb-1">
              Email Address
            </h1>
            <input
              type="email"
              className="bg-white/90 w-full p-3 rounded-xl mb-3 outline-none"
              value={email}
              onChange={(e) => setemail(e.target.value)}
            />

            <h1 className="font-semibold text-white mb-1">
              Password
            </h1>
            <input
              type="password"
              className="bg-white/90 w-full p-3 rounded-xl mb-3 outline-none"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
            />

            <h1 className="font-semibold text-white mb-1">
              Phone Number
            </h1>
            <input
              type="number"
              className="bg-white/90 w-full p-3 rounded-xl mb-4 outline-none"
              value={phonenumber}
              onChange={(e) => setphonenumber(e.target.value)}
            />

            <p className="text-gray-300 text-sm text-center mb-4">
              By registering, you agree to the Hostel Rules,
              Terms & Privacy Policy.
            </p>

            <h1 className="text-center text-white mb-2">
              Already Registered?{" "}
              <Link
                className="text-yellow-300 font-semibold hover:underline"
                to="/user/login"
              >
                Login
              </Link>
            </h1>

            <h1 className="text-center text-white mb-4">
              Back to{" "}
              <Link
                to="/"
                className="text-blue-300 font-semibold hover:underline"
              >
                Home Page
              </Link>
            </h1>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-12 w-full rounded-xl transition"
            >
              Register Student 🚀
            </button>

          </form>
        </div>
      </div>
    </>
  )
}

export default AdminRegister;