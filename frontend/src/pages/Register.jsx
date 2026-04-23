import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  // input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Sending:", form);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/register`,
        form
      );

      console.log("Response:", res.data);

      alert("User Registered ✅");

      // redirect to login
      navigate("/");

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert(err.response?.data?.message || "Register Failed ❌");
    }
  };

  return (
    <div className="auth-box">   {/* 🔥 CENTER FIX */}
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>

        <input
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
          required
        />

        <input
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Enter Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>

        <p>
          Already have account? <Link to="/">Login</Link>
        </p>
      </form>
    </div>
  );
}