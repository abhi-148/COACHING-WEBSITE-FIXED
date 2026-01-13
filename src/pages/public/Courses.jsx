import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Courses.css";

const courseData = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Development",
    duration: "6 Months",
    level: "Beginner to Advanced",
    slug: "full-stack"
  },
  {
    id: 2,
    title: "MERN Stack Mastery",
    category: "Development",
    duration: "5 Months",
    level: "Intermediate",
    slug: "mern"
  },
  {
    id: 3,
    title: "Data Analytics with Python",
    category: "Data",
    duration: "4 Months",
    level: "Beginner",
    slug: "data-analytics"
  },
  {
    id: 4,
    title: "UI/UX Design",
    category: "Design",
    duration: "3 Months",
    level: "Beginner",
    slug: "ui-ux"
  },
  {
    id: 5,
    title: "Java for Placements",
    category: "Programming",
    duration: "4 Months",
    level: "Intermediate",
    slug: "java"
  },
  {
    id: 6,
    title: "DSA & Interview Prep",
    category: "Programming",
    duration: "5 Months",
    level: "Advanced",
    slug: "dsa"
  }
];

export default function Courses() {
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  const filtered =
    filter === "All"
      ? courseData
      : courseData.filter(c => c.category === filter);

  return (
    <div className="courses-page">

      <div className="courses-header">
        <h1>Our Popular Courses</h1>
        <p>Choose the right course to build your career</p>
      </div>

      <div className="course-filters">
        {["All", "Development", "Programming", "Data", "Design"].map(cat => (
          <button
            key={cat}
            className={filter === cat ? "active" : ""}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="course-grid">
        {filtered.map(course => (
          <div key={course.id} className="course-card">
            <h3>{course.title}</h3>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Level:</strong> {course.level}</p>

            <button onClick={() => navigate(`/course/${course.slug}`)}>
              View Details
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}
