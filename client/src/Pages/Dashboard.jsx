import React, { useEffect, useState } from "react";
import "./Dashboard.css";

const LS_KEY = "expenses_cache";

function loadFromLocal(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveToLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export default function Dashboard() {
  const [items, setItems] = useState(() => loadFromLocal(LS_KEY, []));
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Grocery");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const categories = [
    "Grocery",
    "Bills",
    "Electric",
    "EMI",
    "Transport",
    "Entertainment",
    "Other",
  ];

  useEffect(() => {
    saveToLocal(LS_KEY, items);
  }, [items]);

  function handleAdd(e) {
    e.preventDefault();
    const a = Number(amount);
    if (!a || a <= 0) {
      alert("Enter a valid amount");
      return;
    }

    const entry = {
      id: Date.now(),
      amount: Number(a.toFixed(2)),
      category,
      note,
      date,
    };

    setItems((prev) => [entry, ...prev]);
    setAmount("");
    setNote("");
    setCategory("Grocery");
    setDate(new Date().toISOString().slice(0, 10));
  }

  function handleDelete(id) {
    if (!confirm("Delete this item?")) return;
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  const total = items.reduce((s, i) => s + (Number(i.amount) || 0), 0);

  const salaryObj = (() => {
    try {
      const s = JSON.parse(localStorage.getItem("salary_current") || "null");
      return s && s.amount ? Number(s.amount) : 0;
    } catch {
      return 0;
    }
  })();

  const balance = Number((salaryObj - total).toFixed(2));

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard Overview</h1>

      {/* ⭐ TOP 3 CARDS */}
      <div className="top-cards">
        <div className="card income-card hover-jump">
          <div className="card-label">Income</div>
          <div className="card-value">₹{salaryObj.toLocaleString()}</div>
        </div>

        <div className="card expense-card hover-jump">
          <div className="card-label">Expenses</div>
          <div className="card-value">₹{total.toLocaleString()}</div>
        </div>

        <div className="card balance-card hover-jump">
          <div className="card-label">Balance</div>
          <div className="card-value">
            {balance >= 0
              ? `₹${balance.toLocaleString()}`
              : `-₹${Math.abs(balance).toLocaleString()}`}
          </div>
        </div>
      </div>

      {/* ⭐ MAIN CONTENT ROW */}
      <div className="main-row">

        {/* LEFT — TRANSACTIONS */}
        <div className="glass-box list-box">
          <h2 className="section-title">Recent Transactions</h2>

          {items.length === 0 && (
            <div className="empty">
              No transactions yet — add one using the right panel.
            </div>
          )}

          <div className="tx-list">
            {items.map((it) => (
              <div className="tx-row" key={it.id}>
                <div className="tx-left">
                  <div className="pill">{it.category}</div>
                  <div className="tx-meta">
                    <div className="tx-note">{it.note || "No note"}</div>
                    <div className="tx-date muted">{it.date}</div>
                  </div>
                </div>

                <div className="tx-right">
                  <div className="tx-amt">₹{it.amount.toFixed(2)}</div>
                  <button className="tx-del" onClick={() => handleDelete(it.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — ADD EXPENSE FORM */}
        <div className="glass-box form-box">
          <h2 className="section-title">Add Expense</h2>

          <form onSubmit={handleAdd}>
            <label>Amount (₹)</label>
            <input
              className="fld"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <label>Category</label>
            <select
              className="fld"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <label>Note</label>
            <input
              className="fld"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            <label>Date</label>
            <input
              className="fld"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <button className="btn" type="submit">
              Add Expense
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}