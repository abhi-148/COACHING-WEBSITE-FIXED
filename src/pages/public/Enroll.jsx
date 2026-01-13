import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Enroll.css";

export default function Enroll() {
  const { slug } = useParams();          // course slug
  const navigate = useNavigate();        // navigation hook

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 👉 Fake enroll success → redirect to checkout
    navigate(`/checkout/${slug}`);
  };

  return (
    <div className="enroll-page">

      <div className="enroll-card">
        <h1>Join This Course</h1>

        <p className="course-name">
          Course: <strong>{slug.replace("-", " ")}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Proceed to Payment
          </button>
        </form>

        <div className="trust-strip">
          🔒 Secure Enrollment · 🚫 No Spam · 📞 Support Available
        </div>
      </div>

    </div>
  );
}
