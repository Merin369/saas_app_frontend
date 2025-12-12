import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./Signup.css";

export default function Signup({ setUser }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // ✅ Signup request
      const response = await API.post("/auth/signup", form);
      const data = response.data;

      if (!data?.token) {
        console.warn("⚠️ Signup succeeded but no token received:", data);
        throw new Error("Invalid server response. Please try again.");
      }

      // ✅ Save user & token
      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("token", data.token);

      // ✅ Update global user state
      setUser(data);

      console.log("✅ Signup successful:", data.email, "Role:", data.role);

      // ✅ Redirect
      if (data.role === "admin") navigate("/admin");
      else navigate("/dashboard");
    } catch (err) {
      console.error("❌ Signup error:", err.response?.data || err.message);
      setError(
        err.response?.data?.message ||
          "Signup failed. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-card">
        <h2 className="signup-title">Create Your Account ✨</h2>
        <p className="signup-subtitle">Join us and get started today</p>

        {/* Error message */}
        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit} className="signup-form">
          {/* Name field */}
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />
          </div>

          {/* Email field */}
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </div>

          {/* Password field with toggle */}
          <div className="form-group password-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a password"
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <button type="submit" className="signup-button" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
