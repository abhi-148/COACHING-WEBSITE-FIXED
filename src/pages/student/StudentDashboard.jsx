
import "./StudentDashboard.css";

export default function StudentDashboard() {
  return (
    <div className="student-dashboard">

      {/* WELCOME */}
      <div className="welcome-banner">
        <h1>Welcome back, Student 👋</h1>
        <p>Stay consistent. You’re doing great!</p>
      </div>

      {/* QUICK STATS */}
      <div className="stats-grid">
        <div className="stat-card">
          <h2>4</h2>
          <span>Enrolled Courses</span>
        </div>
        <div className="stat-card">
          <h2>82%</h2>
          <span>Attendance</span>
        </div>
        <div className="stat-card">
          <h2>65%</h2>
          <span>Overall Progress</span>
        </div>
        <div className="stat-card">
          <h2>3</h2>
          <span>Upcoming Classes</span>
        </div>
      </div>

      {/* NEXT CLASS */}
      <div className="next-class">
        <h2>⏰ Next Live Class</h2>
        <p><strong>React Live Class</strong></p>
        <span>Tomorrow at 6:00 PM</span>
        <button>Join Class</button>
      </div>

      {/* PROGRESS */}
      <div className="progress-section">
        <h2>Your Learning Progress</h2>

        <div className="progress-item">
          <span>Full Stack Web Development</span>
          <div className="progress-bar">
            <div style={{ width: "70%" }}></div>
          </div>
        </div>

        <div className="progress-item">
          <span>DSA & Interview Prep</span>
          <div className="progress-bar">
            <div style={{ width: "55%" }}></div>
          </div>
        </div>

        <div className="progress-item">
          <span>Java for Placements</span>
          <div className="progress-bar">
            <div style={{ width: "40%" }}></div>
          </div>
        </div>
      </div>

      {/* ONGOING COURSES */}
      <div className="courses-section">
        <h2>Ongoing Courses</h2>

        <div className="course-card">
          <h3>Full Stack Web Development</h3>
          <p>Next topic: React Hooks</p>
          <button>Continue Learning</button>
        </div>

        <div className="course-card">
          <h3>DSA & Interview Prep</h3>
          <p>Next topic: Binary Search</p>
          <button>Practice Now</button>
        </div>
      </div>

      {/* SMART TIP */}
      <div className="smart-tip">
        💡 <strong>Tip:</strong> Students with 85%+ attendance get better placement results.
        Try to attend the next 2 classes!
      </div>

    </div>
  );
}
