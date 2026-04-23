import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: ""
  });

  const token = localStorage.getItem("token");

  const fetchExpenses = async () => {
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/expense`,
      {
        headers: { Authorization: token }
      }
    );
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addExpense = async () => {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/api/expense`,
      form,
      {
        headers: { Authorization: token }
      }
    );
    fetchExpenses();
  };

  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>

      <div className="form-box">
        <input name="title" placeholder="Title" onChange={handleChange} />
        <input name="amount" placeholder="Amount" onChange={handleChange} />
        <input name="category" placeholder="Category" onChange={handleChange} />
        <button onClick={addExpense}>Add</button>
      </div>

      <div className="expense-list">
        {expenses.map((e, i) => (
          <div className="expense-card" key={i}>
            <h3>{e.title}</h3>
            <p>₹ {e.amount}</p>
            <span>{e.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
}