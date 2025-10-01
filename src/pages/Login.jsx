import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/login", form);
      const token = res.data?.token;
      if (!token) throw new Error("Token missing in response");
    //   localStorage.setItem("token", token);
        localStorage.setItem("token", res.data.token);
      alert("Logged in");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert((err.response?.data?.message || err.message || "Login failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-purple-600 mb-6 text-center">Welcome back</h1>

        <form className="space-y-4" onSubmit={submit}>
          <input name="email" value={form.email} onChange={change} required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Email address" />

          <input name="password" type="password" value={form.password} onChange={change} required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Password" />

          <button type="submit" disabled={loading}
            className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-4 text-sm text-center text-gray-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-purple-600 font-semibold">Register</Link>
        </p>
      </div>
    </div>
  );
}
