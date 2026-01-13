import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./CourseDetails.css";

const courseDetailsMap = {
  "full-stack": {
    title: "Full Stack Web Development",
    desc: "Become a job-ready full stack developer with real projects.",
    mentor: "Rahul Mehta (8+ Years Experience)"
  },
  "mern": {
    title: "MERN Stack Mastery",
    desc: "Master MongoDB, Express, React and Node.js.",
    mentor: "Ankit Sharma (Ex-Amazon)"
  },
  "data-analytics": {
    title: "Data Analytics with Python",
    desc: "Learn data analysis, visualization & Python.",
    mentor: "Priya Verma (Data Scientist)"
  },
  "ui-ux": {
    title: "UI/UX Design",
    desc: "Design beautiful and user-friendly interfaces.",
    mentor: "Neha Patel (UI Lead)"
  },
  "java": {
    title: "Java for Placements",
    desc: "Crack Java interviews with strong fundamentals.",
    mentor: "Amit Singh (Java Architect)"
  },
  "dsa": {
    title: "DSA & Interview Prep",
    desc: "Ace coding interviews with structured DSA prep.",
    mentor: "Saurabh Jain (FAANG Mentor)"
  }
};

export default function CourseDetails() {
  const { slug } = useParams();           // ✅ dynamic slug
  const navigate = useNavigate();         // ✅ hook inside component
  const [open, setOpen] = useState(null);

  const course = courseDetailsMap[slug];

  const syllabus = [
    "Fundamentals & Basics",
    "Core Concepts",
    "Advanced Topics",
    "Live Projects",
    "Interview Preparation"
  ];

  if (!course) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Course not found</h2>
      </div>
    );
  }

  return (
    <div className="course-details">

      {/* ================= BANNER ================= */}
      <section className="course-banner">
        <h1>{course.title}</h1>
        <p>{course.desc}</p>

        <button
          className="enroll-btn"
          onClick={() => navigate(`/enroll/${slug}`)}
        >
          Enroll Now
        </button>
      </section>

      {/* ================= TRUST ================= */}
      <section className="trust-badges">
        <div>⭐ 4.9 Rating</div>
        <div>👨‍🎓 10,000+ Students</div>
        <div>💼 Placement Support</div>
        <div>📜 Certificate</div>
      </section>

      {/* ================= SYLLABUS ================= */}
      <section className="syllabus">
        <h2>Course Syllabus</h2>

        {syllabus.map((item, i) => (
          <div key={i} className="accordion-item">
            <div
              className="accordion-header"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <h3>{item}</h3>
              <span>{open === i ? "−" : "+"}</span>
            </div>

            {open === i && (
              <div className="accordion-body">
                <p>Detailed explanation of {item}.</p>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* ================= MENTOR ================= */}
      <section className="mentor">
        <h2>Your Mentor</h2>
        <p>{course.mentor}</p>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="final-cta">
        <h2>Ready to Start Your Career?</h2>

        <button
          className="enroll-btn big"
          onClick={() => navigate(`/enroll/${slug}`)}
        >
          Join This Course
        </button>
      </section>

    </div>
  );
}
