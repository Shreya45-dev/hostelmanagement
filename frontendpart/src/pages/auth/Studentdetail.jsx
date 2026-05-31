import { useEffect, useState } from "react";
import axios from "axios";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/admin/allusers",
          { withCredentials: true }
        );

        setStudents(res.data.users);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600">
        Loading students...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white p-6">

      {/* Header */}
      <h1 className="text-3xl font-bold text-center mb-8">
        🎓 Student List
      </h1>

      {/* Table */}
      <div className="overflow-x-auto max-w-6xl mx-auto bg-white/10 border  rounded-2xl shadow-lg">
        <table className="w-full text-left">

          <thead className="bg-white/20 text-white">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Room</th>
              <th className="p-3">Payment</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr
                key={student._id}
                className="border-b border-white/10 hover:bg-white/10"
              >
                <td className="p-3">{student.fullName}</td>
                <td className="p-3">{student.email}</td>
                <td className="p-3">{student.phonenumber}</td>

                <td className="p-3">
                  {student.selectRoom?.roomNo || "Not Selected"}
                </td>

                <td className="p-3">
                  {student.isPaid ? (
                    <span className="text-green-400 font-semibold">
                      Paid
                    </span>
                  ) : (
                    <span className="text-red-400 font-semibold">
                      Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* Empty State */}
      {students.length === 0 && (
        <p className="text-center mt-6 text-gray-300">
          No students found
        </p>
      )}
    </div>
  );
}