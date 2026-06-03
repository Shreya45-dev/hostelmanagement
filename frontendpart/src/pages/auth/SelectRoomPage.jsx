import react from 'react'

    import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
const SelectRoomPage=()=>{
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const[user,setUser]=useState(null)
  

  const navigate = useNavigate();
  const userId=useParams().userId
  useEffect(() => {
    const fetchMyRoom = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/auth/my-room",
          { withCredentials: true }
        );
          setUser(res.data.user)
        setRoom(res.data.user.selectRoom);
        console.log(room);
      } catch (err) {
        console.log(err);
        console.log(err.response?.status);
        console.log(err.response?.data);
        alert(err.response?.data?.message || "Failed to fetch room");
      } finally {
        setLoading(false);
      }
    };

    fetchMyRoom();
  }, []);
    

 const handlePayment = async () => {
  await axios.post(
    "http://localhost:3000/api/auth/pay-room",
    {},
    { withCredentials: true }
  );

  alert("Payment Successful");
};

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading your room...
      </div>
    );
  }

  if (!room) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <p className="text-gray-600">No room selected yet</p>

        <button
          onClick={() => navigate("/user/path")}
          className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg"
        >
          Choose Room
        </button>
      </div>
    );
  }

  const available = room.capacity - room.occupied;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8">

        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800">
          My Selected Room
        </h1>

        {/* Room Card */}
        <div className="mt-6 bg-gray-50 border rounded-xl p-6">
          <h2 className="text-xl font-semibold text-blue-600">
            Room {room.roomNo}
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-3 text-gray-700">
            <p>Capacity: {room.capacity}</p>
            <p>Occupied: {room.occupied}</p>
            <p className="text-green-600 font-semibold">
              Available: {available}
            </p>
            <p>Status: {user?.isPaid ? "Paid ✅" : "Pending ❌"}</p>
          </div>
        </div>

        {/* Payment Section */}
        <div className="mt-6 border rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-3">
            Payment Details
          </h3>

          <div className="flex justify-between">
            <span>Hostel Fee</span>
            <span>₹500</span>
          </div>

          <div className="flex justify-between mt-2">
            <span>Security Deposit</span>
            <span>₹1000</span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹1500</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={() => navigate("/user/path")}
            className="w-1/2 border py-2 rounded-lg hover:bg-gray-100"
          >
           {user?.isPaid ? "RoomNo: " + room.roomNo : "Change Room"}
          </button>
           <button
            onClick={() => navigate("/user/path")}
            className="w-1/2 border py-2 rounded-lg hover:bg-gray-100"
          >
            All Room
          </button>

          <button
            onClick={handlePayment}
            disabled={room.isPaid || paying}
            className="w-1/2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {user?.isPaid
              ? "Already Paid"
              : "Pay Now"}
          </button>
        </div>
      </div>
    </div>
  );
}
export default SelectRoomPage;