import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard">

      {/* HERO */}
      <div className="admin-hero">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Monitor performance, manage courses & grow your institute</p>
        </div>
        <span className="date">{new Date().toDateString()}</span>
      </div>

      {/* QUICK ACTIONS */}
      <div className="quick-actions">

        <div
          className="action-card primary"
          onClick={() => navigate("/admin/courses")}
        >
          <h3>➕ Add New Course</h3>
          <p>Create & publish new courses</p>
        </div>

        <div
          className="action-card"
          onClick={() => navigate("/admin/students")}
        >
          <h3>👨‍🎓 Manage Students</h3>
          <p>View, edit or remove students</p>
        </div>

        <div
          className="action-card"
          onClick={() => navigate("/admin/reports")}
        >
          <h3>📊 Reports & Revenue</h3>
          <p>Check income & performance</p>
        </div>

      </div>

      {/* METRICS */}
      <div className="metrics">
        <div className="metric-card">
          <h2>1,240</h2>
          <span>Total Students</span>
        </div>
        <div className="metric-card">
          <h2>28</h2>
          <span>Active Courses</span>
        </div>
        <div className="metric-card">
          <h2>92%</h2>
          <span>Avg Attendance</span>
        </div>
        <div className="metric-card highlight">
          <h2>₹18L</h2>
          <span>Monthly Revenue</span>
        </div>
      </div>

      {/* LOWER GRID */}
      <div className="lower-grid">

        {/* RECENT ACTIVITY */}
        <div className="panel">
          <h3>Recent Activity</h3>
          <ul className="activity">
            <li>👤 12 new students enrolled today</li>
            <li>📘 New course “React Advanced” added</li>
            <li>💰 ₹1.2L revenue generated yesterday</li>
            <li>📊 Attendance updated for DSA batch</li>
          </ul>
        </div>

        {/* TOP COURSES */}
        <div className="panel">
          <h3>Top Performing Courses</h3>
          <div className="course-row">
            <span>Full Stack Web Dev</span>
            <strong>420 Students</strong>
          </div>
          <div className="course-row">
            <span>DSA & Interview Prep</span>
            <strong>310 Students</strong>
          </div>
          <div className="course-row">
            <span>Java for Placements</span>
            <strong>280 Students</strong>
          </div>
        </div>

        {/* ALERTS */}
        <div className="panel alert">
          <h3>System Insight</h3>
          <p>
            📌 Attendance above <b>90%</b> improves placement success.
            Consider adding <b>mock interviews</b> for final-year students.
          </p>
        </div>

      </div>

    </div>
  );
}
