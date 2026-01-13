import { useState } from "react";
import "./ManageCourses.css";

export default function ManageCourses() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "Full Stack Web Development",
      duration: "6 Months",
      level: "Beginner to Advanced",
      students: 420
    },
    {
      id: 2,
      title: "DSA & Interview Prep",
      duration: "5 Months",
      level: "Advanced",
      students: 310
    },
    {
      id: 3,
      title: "Java for Placements",
      duration: "4 Months",
      level: "Intermediate",
      students: 280
    }
  ]);

  const [form, setForm] = useState({
    title: "",
    duration: "",
    level: ""
  });

  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setCourses(
        courses.map((c) =>
          c.id === editingId ? { ...c, ...form } : c
        )
      );
      setEditingId(null);
    } else {
      setCourses([
        ...courses,
        {
          id: Date.now(),
          ...form,
          students: 0
        }
      ]);
    }

    setForm({ title: "", duration: "", level: "" });
  };

  const handleEdit = (course) => {
    setForm(course);
    setEditingId(course.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this course?")) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="manage-courses">

      <h1>Manage Courses</h1>
      <p className="subtitle">Add, edit or remove coaching courses</p>

      {/* ADD / EDIT FORM */}
      <form className="course-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Course Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="duration"
          placeholder="Duration (e.g. 6 Months)"
          value={form.duration}
          onChange={handleChange}
          required
        />

        <select
          name="level"
          value={form.level}
          onChange={handleChange}
          required
        >
          <option value="">Select Level</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
          <option>Beginner to Advanced</option>
        </select>

        <button type="submit">
          {editingId ? "Update Course" : "Add Course"}
        </button>
      </form>

      {/* COURSE LIST */}
      <div className="course-table">
        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Duration</th>
              <th>Level</th>
              <th>Students</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td>{course.title}</td>
                <td>{course.duration}</td>
                <td>{course.level}</td>
                <td>{course.students}</td>
                <td className="actions">
                  <button className="edit" onClick={() => handleEdit(course)}>
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => handleDelete(course.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {courses.length === 0 && (
              <tr>
                <td colSpan="5" className="empty">
                  No courses available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
