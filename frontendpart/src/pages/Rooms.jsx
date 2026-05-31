import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Rooms = () => {
    
  const [rooms, setRooms] = useState([])


  const [roomNo, setRoomNo] = useState("");
  const [capacity, setCapacity] = useState("");
  const[costperhead,setCostperhead]=useState("")
  const deleteRoom=async(id)=>{
    try{
      const res=await axios.delete(`http://localhost:3000/api/admin/room/delete/${id}`,{withCredentials:true})
      setRooms(rooms.filter((room)=>room._id!==id))
    }
    catch(error){
      console.log(error);
      alert("something went wrong");
    }
  }
  const addRoom = async (e) => {
    e.preventDefault();

    if (!roomNo || !capacity || !costperhead) return;
    try{
        const res=await axios.post("http://localhost:3000/api/admin/room/add",{roomNo,capacity,costperhead},{withCredentials:true})
        setRooms([...rooms, res.data.room]);
    }
    catch(error){
        console.log(error);
        alert("something went wrong");
    }
  };
  console.log(rooms)
      useEffect(() => {
        const fetchRooms = async () => {
          try {
            const allrooms=await axios.get("http://localhost:3000/api/admin/room/show",{withCredentials:true})
            setRooms(allrooms.data.rooms);
          } catch (error) {
            console.log(error);
          }
        };
        fetchRooms();
      }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white p-6">

      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-center">
        🏨 Room Management System
      </h1>
      <Link to="/allusers" className="block text-center mb-6 text-blue-400 hover:underline">
        View All Students
      </Link>
      {/* Add Room Form */}
      <div className="bg-white/10 p-6 rounded-2xl border border-white/20 mb-8 max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Add New Room</h2>

        <form onSubmit={addRoom} className="flex gap-4 flex-wrap">

          <input
            type="text"
            placeholder="Room No"
            value={roomNo}
            onChange={(e) => setRoomNo(e.target.value)}
            className="p-2 rounded-lg text-black flex-1"
          />

          <input
            type="number"
            placeholder="Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="p-2 rounded-lg text-black flex-1"
          />

          <input
            type="number"
            placeholder="Cost Per Head"
            value={costperhead}
            onChange={(e) => setCostperhead(e.target.value)}
            className="p-2 rounded-lg text-black flex-1"
          />

          <button
            type="submit"
            className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add Room
          </button>

        </form>
      </div>

      {/* Room Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        {rooms.map((room) => (
          <div
            key={room.id}
            className="bg-white/10 border border-white/20 p-5 rounded-2xl shadow-lg"
          >
            <h2 className="text-xl font-bold mb-2">
              Room {room.roomNo}
            </h2>

            <p>Capacity: {room.capacity}</p>
            <p>Occupied: {room.occupied}</p>
              <p>Cost Per Head: ₹{room.costperhead}</p>
              
            {room.students.map((student) => (
              <p  className="text-sm text-gray-300">
                {student.fullName} ({student.email}){student.phonenumber}
              </p>
            ))}
              <p className={`mt-2 font-semibold ${
                room.status === "Full"
                  ? "text-red-400"
                  : "text-green-400"
              }`}
              >
              Status: {room.status}
            </p>

            <button onClick={()=>{deleteRoom(room._id) }} className="mt-4 bg-red-600 px-3 py-1 rounded-lg hover:bg-red-700">
              Delete
            </button>
            <button className="mt-4 bg-blue-600 px-3 py-1 rounded-lg hover:bg-blue-700">
            <Link to={`/edit/${room._id}`}>  Edit</Link>
            </button>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Rooms;