import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiClient";
import { AuthContext } from "../../auth/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Error state
  const [error, setError] = useState("");

  // Automatic route mapping by user role
  const redirectAfterLogin = (role) => {
    switch (role) {
      case "FARMER":
        return navigate("/farmer/scan");
      case "SUPPLIER":
        return navigate("/supplier/my-batches");
      case "AGENT":
        return navigate("/agent/pending");
      case "ADMIN":
        return navigate("/admin/audits");
      default:
        return navigate("/login");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/users/login", { email, password });

      // Save token & user
      login({
        token: res.data.token,
        user: res.data.user,
      });

      // Redirect based on role
      redirectAfterLogin(res.data.user.role);

    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="page-container">
      <h1 className="text-2xl font-bold mb-4">Welcome Back</h1>
      <p className="text-gray-600 mb-6">Login to continue</p>

      <form onSubmit={handleSubmit} className="space-y-4">

        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded-md text-sm">
            {error}
          </div>
        )}

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full p-2 border rounded-md"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full p-2 border rounded-md"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[var(--brand-green)] text-white p-2 rounded-md hover:bg-[var(--brand-green-light)]"
        >
          Login
        </button>

      </form>

      <div className="text-sm mt-4">
        <span className="text-gray-600">Don't have an account?</span>{" "}
        <button
          onClick={() => navigate("/register")}
          className="text-[var(--brand-green)] font-medium"
        >
          Register
        </button>
      </div>
    </div>
  );
}
