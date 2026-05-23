import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message || "Login failed. Please try again.");
      setLoading(false);
      return;
    }

    if (data?.user) {
      setMessage("Login successful! Redirecting...");
      setTimeout(() => navigate('/admin'), 500);
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#07152f] to-[#0d1c39] px-6">
      <div className="w-full max-w-md rounded-3xl border border-[#d4af37]/20 bg-white p-10 shadow-2xl">
        <div className="mb-10 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37] text-2xl font-bold text-[#07152f]">
              N
            </div>
          </div>
          <h1 className="text-3xl font-bold text-[#07152f]">
            Nexora Admin
          </h1>
          <p className="mt-2 text-slate-600">
            Sign in to access the dashboard
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#07152f]">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded-2xl border border-slate-300 px-5 py-4 text-[#07152f] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#07152f]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-2xl border border-slate-300 px-5 py-4 text-[#07152f] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              required
            />
          </div>

          {error && (
            <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-red-700">
              {error}
            </div>
          )}

          {message && (
            <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-700">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#d4af37] py-4 font-bold text-[#07152f] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
