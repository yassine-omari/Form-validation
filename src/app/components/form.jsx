"use client";
import { useState } from "react";

export default function UserForm() {
  const [form, setForm] = useState({
    username: "",
    email: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation (UX only)
    if (form.username.trim().length < 3) {
      setError("Username must be at least 3 characters long.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        // Handles 400 and 409 from server
        setError(data.error || "Something went wrong.");
        return;
      }

      // Success (201)
      setSuccess(data.message);
      setForm({ username: "", email: "" });
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-[320px] space-y-5"
      >
        <h2 className="text-2xl font-bold text-center text-black">
          Create Account
        </h2>

        <div className="space-y-1">
          <label className="text-sm text-black">Username</label>
          <input
            type="text"
            name="username"
            placeholder="yassine"
            value={form.username}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-black"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-black">Email</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-black"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit"}
        </button>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        {success && <p className="text-green-700 text-sm">{success}</p>}
      </form>
    </div>
  );
}
 