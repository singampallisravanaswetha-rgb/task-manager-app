import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { toast, ToastContainer } from "react-toastify";

import API from "../api/axios";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleLogin = async () => {

    try {

      const { data } = await API.post(
        "/auth/login",
        formData
      );

      localStorage.setItem("token", data.token);

      toast.success("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      toast.error(error.response.data);

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">

      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-[350px] border border-white/20">

        <h1 className="text-4xl font-bold text-white text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-300 text-center mb-8">
          Login to manage your tasks
        </p>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none mb-4"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none mb-6"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:scale-105 transition duration-300"
        >
          Login
        </button>

        <p className="text-gray-300 text-center mt-6 text-sm">

          Don't have an account?

          <Link
            to="/register"
            className="text-white font-semibold ml-1 hover:underline"
          >
            Register
          </Link>

        </p>

      </div>

      <ToastContainer />

    </div>
  );
}

export default Login;