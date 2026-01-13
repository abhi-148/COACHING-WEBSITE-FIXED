import "./Reports.css";

export default function Reports() {
  return (
    <div className="reports-page">

      {/* HEADER */}
      <div className="reports-header">
        <h1>Reports & Analytics</h1>
        <p>Insights into students, courses and revenue</p>
      </div>

      {/* KPI CARDS */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <h2>1,240</h2>
          <p>Total Students</p>
        </div>
        <div className="kpi-card">
          <h2>₹18.4L</h2>
          <p>Total Revenue</p>
        </div>
        <div className="kpi-card">
          <h2>92%</h2>
          <p>Avg Attendance</p>
        </div>
        <div className="kpi-card">
          <h2>+18%</h2>
          <p>Monthly Growth</p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="charts-grid">

        {/* BAR CHART */}
        <div className="chart-box">
          <h3>Course-wise Enrollments</h3>

          <div className="bar">
            <span>Full Stack</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="bar">
            <span>MERN</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: "70%" }}></div>
            </div>
          </div>

          <div className="bar">
            <span>DSA</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: "60%" }}></div>
            </div>
          </div>

          <div className="bar">
            <span>Java</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: "55%" }}></div>
            </div>
          </div>
        </div>

        {/* MONTHLY TREND */}
        <div className="chart-box">
          <h3>Monthly Revenue Trend</h3>

          <ul className="trend-list">
            <li><span>Jan</span><strong>₹2.1L</strong></li>
            <li><span>Feb</span><strong>₹2.6L</strong></li>
            <li><span>Mar</span><strong>₹3.0L</strong></li>
            <li><span>Apr</span><strong>₹3.4L</strong></li>
            <li><span>May</span><strong>₹3.9L</strong></li>
            <li><span>Jun</span><strong>₹3.4L</strong></li>
          </ul>
        </div>

      </div>

      {/* INSIGHT */}
      <div className="insight-box">
        <h3>Key Insight</h3>
        <p>
          Full Stack and MERN courses contribute more than <strong>55%</strong> of total revenue.
          Attendance above <strong>90%</strong> shows strong student engagement.
        </p>
      </div>

    </div>
  );
}
