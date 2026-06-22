import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { logger } from "../utils/logger";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    role: "", // ✅ FIX: start empty
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");

    if (name === "password") {
      let strength = 0;
      if (value.length >= 6) strength++;
      if (value.length >= 8) strength++;
      if (/[a-z]/.test(value) && /[A-Z]/.test(value)) strength++;
      if (/[0-9]/.test(value)) strength++;
      if (/[^a-zA-Z0-9]/.test(value)) strength++;
      setPasswordStrength(strength);
    }
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      setError("Full name is required");
      return false;
    }
    if (!formData.email.includes("@")) {
      setError("Valid email is required");
      return false;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    if (!formData.role) {
      setError("Please select an account type");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      // Log registration data to console
      // console.log('=== REGISTRATION DATA ===');
      // console.log('Full Name:', formData.fullName);
      // console.log('Email:', formData.email);
      // console.log('Password:', formData.password);
      // console.log('Phone:', formData.phone);
      // console.log('Role:', formData.role);
      // console.log('========================');
      
      const result = await registerUser(
        formData.email,
        formData.password,
        {
          fullName: formData.fullName,
          phone: formData.phone,
          role: formData.role, // ✅ will now be admin/user correctly
        }
      );

      if (result.success) {
        logger.success("Registration successful", formData);
        console.log('✅ User registered successfully with role:', formData.role);
        navigate("/login");
      }
    } catch (err) {
      setError(err.message || "Registration failed");
      logger.error("Registration failed", err);
      console.error('❌ Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-xl p-10">

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl">
            <p className="text-red-600 text-sm font-semibold">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Full Name */}
          <input
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            disabled={loading}
            className="w-full px-6 py-4 bg-gray-50 rounded-2xl"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
            className="w-full px-6 py-4 bg-gray-50 rounded-2xl"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
            className="w-full px-6 py-4 bg-gray-50 rounded-2xl"
          />

          {/* Phone */}
          <input
            name="phone"
            placeholder="Phone (optional)"
            value={formData.phone}
            onChange={handleChange}
            disabled={loading}
            className="w-full px-6 py-4 bg-gray-50 rounded-2xl"
          />

          {/* ✅ FIXED ROLE SELECT */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            disabled={loading}
            className="w-full px-6 py-4 bg-gray-50 rounded-2xl"
          >
            <option value="" disabled>
              Select account type
            </option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-green-700 text-white rounded-2xl"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-green-600 font-bold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
