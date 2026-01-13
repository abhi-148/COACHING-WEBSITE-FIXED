import "./Home.css";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Learn Skills That <span>Shape Your Future</span>
          </h1>
          <p>
            India’s modern coaching platform with expert mentors,
            practical learning, and career-focused courses.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Explore Courses</button>
            <button className="btn-secondary">Join Free Demo</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="student"
          />
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-box">
          <h2>10K+</h2>
          <p>Students Trained</p>
        </div>
        <div className="stat-box">
          <h2>50+</h2>
          <p>Expert Mentors</p>
        </div>
        <div className="stat-box">
          <h2>30+</h2>
          <p>Career Courses</p>
        </div>
        <div className="stat-box">
          <h2>95%</h2>
          <p>Placement Support</p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="features">
        <h2>Why Choose EduCoach?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Live Interactive Classes</h3>
            <p>Real-time learning with industry experts.</p>
          </div>
          <div className="feature-card">
            <h3>Recorded Sessions</h3>
            <p>Missed a class? Watch anytime.</p>
          </div>
          <div className="feature-card">
            <h3>Career Guidance</h3>
            <p>Resume, interview & placement prep.</p>
          </div>
          <div className="feature-card">
            <h3>Affordable Fees</h3>
            <p>Quality education at student-friendly cost.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Start Your Learning Journey Today</h2>
        <p>Join thousands of students building successful careers.</p>
        <button className="btn-primary">Get Started</button>
      </section>
    </>
  );
}
