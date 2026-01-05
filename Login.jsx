import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      // Save token and user data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Optional: notify other components
      window.dispatchEvent(new Event("authChanged"));

      setEmail("");
      setPassword("");

      // Redirect based on role
      if (res.data.user.role === "admin") {
        navigate("/admindashboard");
      } else {
        navigate("/home");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="absolute top-0 left-0 w-full h-full">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1507842217343-583bb7270b66"
        alt="Library background"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Login card */}
      <div className="relative z-10 flex justify-center items-center w-full h-full">
        <div className="max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-10">
          <h1 className="text-4xl font-extrabold text-center text-white mb-2">
            📚 Book Haven
          </h1>
          <p className="text-center text-gray-300 mb-8">
            Sign in to access your library
          </p>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 rounded-xl bg-black/40 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 rounded-xl bg-black/40 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />

            <button
              type="submit"
              className="mt-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-4 rounded-xl shadow-lg transition transform hover:-translate-y-1"
            >
              Login
            </button>
          </form>

          <p className="text-gray-300 mt-6 text-center">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-emerald-400 font-semibold hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
