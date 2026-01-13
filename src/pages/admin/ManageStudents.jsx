import { useState } from "react";
import "./ManageStudents.css";

export default function ManageStudents() {
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      course: "Full Stack Web Dev",
      attendance: "90%",
      status: "Active",
    },
    {
      id: 2,
      name: "Anjali Verma",
      email: "anjali@gmail.com",
      course: "DSA & Interview Prep",
      attendance: "85%",
      status: "Active",
    },
    {
      id: 3,
      name: "Aman Gupta",
      email: "aman@gmail.com",
      course: "Java for Placements",
      attendance: "72%",
      status: "Inactive",
    },
  ]);

  const deleteStudent = (id) => {
    if (window.confirm("Remove this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const filteredStudents = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase());

    const matchCourse =
      courseFilter === "All" || s.course === courseFilter;

    return matchSearch && matchCourse;
  });

  return (
    <div className="manage-students">

      <h1>Manage Students</h1>
      <p className="subtitle">
        View, filter and manage enrolled students
      </p>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        >
          <option value="All">All Courses</option>
          <option>Full Stack Web Dev</option>
          <option>DSA & Interview Prep</option>
          <option>Java for Placements</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="student-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Attendance</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>{student.attendance}</td>
                <td>
                  <span
                    className={
                      student.status === "Active"
                        ? "status active"
                        : "status inactive"
                    }
                  >
                    {student.status}
                  </span>
                </td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}

            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="6" className="empty">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
