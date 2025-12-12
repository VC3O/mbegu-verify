import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiClient";
import { AuthContext } from "../../auth/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("FARMER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  // Redirect user based on their role
  const redirectAfterLogin = (role) => {
    switch (role) {
      case "FARMER":
        return navigate("/farmer/scan");
      case "SUPPLIER":
        return navigate("/supplier/my-batches");
      case "AGENT":
        return navigate("/agent/pending");
      case "admin":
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
      const res = await api.post("/users/register", {
        name,
        phone,
        role,
        email,
        password,
      });

      // Expected backend response:
      // { token: "...", user: { id, name, email, role } }

      if (!res.data?.token || !res.data?.user) {
        throw new Error("Invalid server response");
      }

      // Save token & user immediately
      login({
        token: res.data.token,
        user: res.data.user,
      });

      // Redirect based on role
      redirectAfterLogin(res.data.user.role);

    } catch (err) {
      console.error("Registration Error:", err);
      setError(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="page-container">
      <h1 className="text-2xl font-bold mb-4">Create an Account</h1>
      <p className="text-gray-600 mb-6">Join Mbegu Verify</p>

      <form onSubmit={handleSubmit} className="space-y-4">

        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded-md text-sm">
            {error}
          </div>
        )}

        {/* Name */}
        <div>
          <label className="block text-sm mb-1 font-medium">Full Name</label>
          <input
            type="text"
            className="w-full p-2 border rounded-md"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm mb-1 font-medium">Phone Number</label>
          <input
            type="text"
            className="w-full p-2 border rounded-md"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm mb-1 font-medium">Email</label>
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
          <label className="block text-sm mb-1 font-medium">Password</label>
          <input
            type="password"
            className="w-full p-2 border rounded-md"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Role selection */}
        <div>
          <label className="block text-sm mb-1 font-medium">Account Type</label>
          <select
            className="w-full p-2 border rounded-md"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="FARMER">Farmer</option>
            <option value="SUPPLIER">Supplier</option>
            <option value="AGENT">Inspection Agent</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[var(--brand-green)] text-white p-2 rounded-md hover:bg-[var(--brand-green-light)]"
        >
          Register
        </button>

      </form>

      <div className="text-sm mt-4">
        <span className="text-gray-600">Already have an account?</span>{" "}
        <button
          onClick={() => navigate("/login")}
          className="text-[var(--brand-green)] font-medium"
        >
          Login
        </button>
      </div>
    </div>
  );
}
