import react from  'react'
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

   const UserHome=()=>{
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
const navigate = useNavigate();
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/admin/room/show",
          {
            withCredentials: true,
          }
        );

        setRooms(res.data.rooms);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const handleChooseRoom = async (roomId) => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/auth/select/room/${roomId}`,
        {
          withCredentials: true,
        }
      );

      alert("Room selected successfully!");
      navigate("/select-room");
      console.log(res.data);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to select room");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading rooms...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          Choose Your Hostel Room
        </h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => {
            const availableBeds =
              room.capacity - room.occupied;

            return (
              <div
                key={room._id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
              >
                <h2 className="text-xl font-bold text-blue-600">
                  Room {room.roomNo}
                </h2>

                <div className="mt-4 space-y-2">
                  <p>
                    <span className="font-semibold">
                      Capacity:
                    </span>{" "}
                    {room.capacity}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Occupied:
                    </span>{" "}
                    {room.occupied}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Available Beds:
                    </span>{" "}
                    {availableBeds}
                  </p>
                </div>

                <div className="mt-5">
                  {availableBeds > 0 ? (
                    <button
                      onClick={() =>
                        handleChooseRoom(room._id)
                      }
                      className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                    >
                      Choose Room
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-red-400 text-white py-2 rounded-lg cursor-not-allowed"
                    >
                      Full
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {rooms.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            No rooms available.
          </div>
        )}
      </div>
    </div>
  );
}
export default UserHome