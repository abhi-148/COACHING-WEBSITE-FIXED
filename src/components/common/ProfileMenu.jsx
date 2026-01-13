import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../../utils/auth";
import "./ProfileMenu.css";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const user = getUser();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <div className="profile-menu">
      <button className="profile-btn" onClick={() => setOpen(!open)}>
        <span className="avatar">{user.email[0].toUpperCase()}</span>
        <span className="role">{user.role}</span>
        <span className="caret">▾</span>
      </button>

      {open && (
        <div className="dropdown">
          <div className="info">
            <strong>{user.email}</strong>
            <small>{user.role.toUpperCase()}</small>
          </div>

          {user.role === "student" && (
            <>
              <button onClick={() => navigate("/student/dashboard")}>
                Student Dashboard
              </button>
              <button onClick={() => navigate("/student/attendance")}>
                Attendance
              </button>
            </>
          )}

          {user.role === "admin" && (
            <>
              <button onClick={() => navigate("/admin/dashboard")}>
                Admin Dashboard
              </button>
              <button onClick={() => navigate("/admin/students")}>
                Manage Students
              </button>
              <button onClick={() => navigate("/admin/reports")}>
                Reports
              </button>
            </>
          )}

          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
