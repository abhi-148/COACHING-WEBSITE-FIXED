import { useState } from "react";
import "./Profile.css";

export default function Profile() {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    course: "Full Stack Web Development",
    attendance: "82%",
    progress: "65%",
    status: "Active",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="profile-page">

      {/* HEADER */}
      <div className="profile-header">
        <div>
          <h1>Student Profile</h1>
          <p>View and manage your personal details</p>
        </div>
        <span className={`status-badge ${profile.status.toLowerCase()}`}>
          {profile.status}
        </span>
      </div>

      {/* MAIN GRID */}
      <div className="profile-grid">

        {/* LEFT CARD */}
        <div className="profile-card">
          <h2>Basic Information</h2>

          <div className="field">
            <label>Name</label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          <div className="field">
            <label>Email</label>
            <input value={profile.email} disabled />
          </div>

          <div className="field">
            <label>Phone</label>
            <input
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          <button
            className="edit-btn"
            onClick={() => setEditing(!editing)}
          >
            {editing ? "Save Profile" : "Edit Profile"}
          </button>
        </div>

        {/* RIGHT CARD */}
        <div className="profile-card">
          <h2>Academic Overview</h2>

          <div className="info-row">
            <span>Primary Course</span>
            <strong>{profile.course}</strong>
          </div>

          <div className="info-row">
            <span>Attendance</span>
            <strong>{profile.attendance}</strong>
          </div>

          <div className="info-row">
            <span>Overall Progress</span>
            <strong>{profile.progress}</strong>
          </div>

          <div className="progress-bar">
            <div style={{ width: profile.progress }}></div>
          </div>
        </div>

      </div>

      {/* ENROLLED COURSES */}
      <div className="enrolled-section">
        <h2>Enrolled Courses</h2>

        <div className="course-list">
          <div className="course-item">
            Full Stack Web Development
            <span>In Progress</span>
          </div>

          <div className="course-item">
            DSA & Interview Prep
            <span>In Progress</span>
          </div>

          <div className="course-item">
            Java for Placements
            <span>Upcoming</span>
          </div>
        </div>
      </div>

    </div>
  );
}
