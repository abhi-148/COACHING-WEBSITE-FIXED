import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { getUser, logout } from "../../utils/auth";
import "./Navbar.css";

export default function Navbar() {
  const user = getUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <nav className="navbar">

      {/* LEFT */}
      <div className="nav-left">
        <div className="logo">EduPro</div>
      </div>

      {/* HAMBURGER (MOBILE) */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      {/* CENTER + RIGHT */}
      <div className={`nav-wrapper ${open ? "open" : ""}`}>

        {/* LINKS */}
        {user?.role === "student" && (
          <ul className="nav-links">
            <li><NavLink to="/student/dashboard">Dashboard</NavLink></li>
            <li><NavLink to="/student/attendance">Attendance</NavLink></li>
            <li><NavLink to="/student/profile">Profile</NavLink></li>
          </ul>
        )}

        {user?.role === "admin" && (
          <ul className="nav-links">
            <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
            <li><NavLink to="/admin/students">Students</NavLink></li>
            <li><NavLink to="/admin/courses">Courses</NavLink></li>
            <li><NavLink to="/admin/reports">Reports</NavLink></li>
          </ul>
        )}

        {/* RIGHT ACTIONS */}
        <div className="nav-right">
          <span className="user-chip">
            {user?.role?.toUpperCase()}
          </span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
}
