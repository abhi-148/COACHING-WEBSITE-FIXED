import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../utils/auth";
import "./Auth.css";

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // login | signup
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const user = login({ ...form, role });
    if (!user) {
      setError("Invalid credentials");
      return;
    }

    // Role-based redirect
    if (user.role === "admin") navigate("/admin/dashboard");
    else navigate("/student/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h1>{mode === "login" ? "Welcome Back" : "Create Account"}</h1>
        <p className="subtitle">
          {mode === "login"
            ? "Login to continue your learning"
            : "Join thousands of learners today"}
        </p>

        {/* ROLE */}
        <div className="role-switch">
          <button
            className={role === "student" ? "active" : ""}
            onClick={() => setRole("student")}
            type="button"
          >
            Student
          </button>
          <button
            className={role === "admin" ? "active" : ""}
            onClick={() => setRole("admin")}
            type="button"
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {error && <div className="error">{error}</div>}

          <button type="submit" className="primary">
            {mode === "login" ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="toggle">
          {mode === "login" ? (
            <>
              New here?{" "}
              <span onClick={() => setMode("signup")}>Create account</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setMode("login")}>Login</span>
            </>
          )}
        </div>

        <div className="trust">
          🔒 Secure · 🚫 No spam · ⚡ Fast access
        </div>

      </div>
    </div>
  );
}
