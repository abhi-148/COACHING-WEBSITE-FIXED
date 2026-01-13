import { useState } from "react";
import "./Attendance.css";

const initialData = [
  { id: 1, name: "Rahul Sharma", course: "Full Stack", status: "Present" },
  { id: 2, name: "Anjali Verma", course: "DSA", status: "Absent" },
  { id: 3, name: "Mohit Jain", course: "Java", status: "Present" },
  { id: 4, name: "Sneha Patel", course: "MERN", status: "Present" },
];

export default function Attendance() {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");

  const toggleStatus = (id) => {
    setData(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, status: item.status === "Present" ? "Absent" : "Present" }
          : item
      )
    );
  };

  const filtered = data.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="attendance-page">

      {/* HEADER */}
      <div className="attendance-header">
        <h1>Attendance Management</h1>
        <p>Track and manage student attendance efficiently</p>
      </div>

      {/* SUMMARY */}
      <div className="attendance-summary">
        <div className="summary-card">
          <h2>{data.length}</h2>
          <p>Total Students</p>
        </div>
        <div className="summary-card present">
          <h2>{data.filter(s => s.status === "Present").length}</h2>
          <p>Present Today</p>
        </div>
        <div className="summary-card absent">
          <h2>{data.filter(s => s.status === "Absent").length}</h2>
          <p>Absent Today</p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="attendance-search">
        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="attendance-table-box">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td className={student.status === "Present" ? "status-present" : "status-absent"}>
                  {student.status}
                </td>
                <td>
                  <button onClick={() => toggleStatus(student.id)}>
                    Toggle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
