import react from 'react'
import { useState } from "react";
import axios from "axios"
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const Edit=()=>{
    

    const navigate=useNavigate()
  const [room, setRoom] = useState([]);
  const[capacity,setCapacity]=useState()
  const[roomNo,setRoomNo]=useState()
  const[occupied,setOccupied]=useState()
  const[costperhead,setCostperhead]=useState()
  const roomId=useParams().roomId
  console.log(roomId)
  useEffect(()=>{
    const fetchRoom=async()=>{
        try{
        const res=await axios.get(`http://localhost:3000/api/admin/room/${roomId}`,{withCredentials:true})
        setRoom(res.data.room)
        setCapacity(res.data.room.capacity)
        setRoomNo(res.data.room.roomNo)
        setOccupied(res.data.room.occupied)
        setCostperhead(res.data.room.costperhead)

    }
    catch(error){
        console.log(error)
        console.log(error.response?.status);
  console.log(error.response?.data);
    }
    }
    fetchRoom()
  }, [])



  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
        const res=await axios.put(`http://localhost:3000/api/admin/room/edit/${roomId}`,{roomNo,capacity,occupied,costperhead},{withCredentials:true})
        console.log(res.data.room)
        navigate("/room/manage")
    } catch (error) {
        console.error("Error updating room:", error);
        console.log(error.response?.status);
  console.log(error.response?.data);
    }

    // API call here
    console.log("Updated Room:", room);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Edit Room
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Room Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
             
            </label>
            <input
              type="text"
              name="roomNo"
              value={roomNo}
              onChange={(e) => setRoomNo(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              placeholder="Enter room number"
            />
          </div>

          {/* Capacity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Capacity
            </label>
            <input
              type="number"
              name="capacity"
              min="1"
              value={capacity}
              onChange={(e)=>setCapacity(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              placeholder="Enter room capacity"
            />
          </div>

          {/* Occupied */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Occupied Beds
            </label>
            <input
              type="number"
              name="occupied"
              min="0"
              max={room.capacity}
              value={occupied}
              onChange={(e) => setOccupied(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              placeholder="Enter occupied beds"
            />
          </div>

          {/* Cost Per Head */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cost Per Head
            </label>
            <input
              type="number"
              name="costperhead"
              min="0"
              value={costperhead}
              onChange={(e) => setCostperhead(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              placeholder="Enter cost per head"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Room Status
            </label>
            <input
              type="text"
              value={`${occupied}/${capacity} Occupied`}
              disabled
              className="w-full rounded-lg bg-gray-100 border border-gray-300 px-4 py-2 text-gray-600"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Update Room
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

    export default Edit