import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { Context } from "../Context/Context";
import { logger } from "../utils/logger";
import Notification from "../components/Notification";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const navigate = useNavigate();
  const { setIsAdmin, setCurrentUser } = useContext(Context);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await loginUser(formData.email, formData.password);
      
      if (result.success) {
        // Update context with user and admin status
        setCurrentUser(result.user);
        setIsAdmin(result.role === 'admin');
        
        // Show success notification
        setNotificationMessage('Login successful! Welcome back 🎉');
        setShowNotification(true);
        
        logger.success('Login successful', { 
          email: formData.email,
          role: result.role 
        });

        // Redirect based on role - use a delay to show notification
        setTimeout(() => {
          if (result.role === 'admin') {
            navigate('/admin/dashboard');
          } else {
            navigate('/');
          }
        }, 1500);
      }
    } catch (err) {
      const errorMessage = err.message || 'Login failed';
      setError(errorMessage);
      logger.error('Login failed', { error: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {showNotification && (
        <Notification 
          message={notificationMessage} 
          type="success" 
          duration={3000}
          onClose={() => setShowNotification(false)}
        />
      )}
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-xl shadow-green-900/5 p-10 border border-gray-100">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-2xl mb-4">
            <span className="text-3xl">🔑</span>
          </div>
          <h2 className="text-3xl font-bold text-[#1a4d2e]">Welcome Back</h2>
          <p className="text-gray-500 mt-2">
            Enter your details to access your account
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl">
            <p className="text-red-600 text-sm font-semibold">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Field */}
          <div>
            <label
              className="block text-sm font-semibold text-gray-700 ml-1 mb-2"
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="hello@example.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all duration-200 text-gray-800"
              required
              disabled={loading}
            />
          </div>

          {/* Password Field */}
          <div>
            <div className="flex justify-between items-center ml-1 mb-2">
              <label
                className="text-sm font-semibold text-gray-700"
                htmlFor="password"
              >
                Password
              </label>
              <a
                href="#"
                className="text-xs font-bold text-green-600 hover:text-green-700 transition"
              >
                Forgot Password?
              </a>
            </div>

            {/* Input Container for Toggle Button */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all duration-200 text-gray-800 pr-14"
                required
                disabled={loading}
              />

              {/* Show/Hide Toggle Button */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-green-600 transition-colors disabled:opacity-50"
                aria-label={showPassword ? "Hide password" : "Show password"}
                disabled={loading}
              >
                {showPassword ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center ml-1">
            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 accent-green-600 cursor-pointer"
              disabled={loading}
            />
            <label
              htmlFor="remember"
              className="ml-2 text-sm text-gray-600 select-none cursor-pointer"
            >
              Remember me for 30 days
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#1a4d2e] hover:bg-[#143b23] disabled:bg-gray-400 text-white font-bold rounded-2xl shadow-lg shadow-green-900/20 transition-all duration-300 transform active:scale-[0.98] mt-2 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Don't have an account?{" "}
          <Link to='/register'>
          <button className="text-green-600 cursor-pointer font-bold hover:underline disabled:opacity-50"
            disabled={loading}
          >
            Create one
          </button>
          </Link>
        </p>
      </div>
      </div>
    </>
  );
}

export default Login;
