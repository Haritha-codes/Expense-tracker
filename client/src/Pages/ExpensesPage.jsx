// client/src/Pages/ExpensesPage.jsx
import React, { useEffect, useState } from "react";
import { loadFromLocal, saveToLocal } from "../utils/localStorage";
import "./ExpensesPage.css";

const DEFAULT_CATEGORIES = ["Grocery", "Bills", "Electricity", "EMI", "Transport", "Other"];

export default function ExpensesPage() {
  const [categories] = useState(DEFAULT_CATEGORIES);
  const [category, setCategory] = useState(categories[0]);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const [expenses, setExpenses] = useState(() => {
    const cached = loadFromLocal("expenses_cache", []);
    return Array.isArray(cached) ? cached : [];
  });

  useEffect(() => {
    saveToLocal("expenses_cache", expenses);
  }, [expenses]);

  function handleAddExpense(e) {
    e?.preventDefault?.();

    const newExpense = {
      _id: "local-" + Date.now(),
      amount: Number(amount) || 0,
      category,
      note: note || "",
      date,
      createdAt: new Date().toISOString(),
    };

    setExpenses(prev => [newExpense, ...prev]);
    setAmount("");
    setNote("");

    const pending = loadFromLocal("pending_expenses", []);
    pending.push(newExpense);
    saveToLocal("pending_expenses", pending);
  }

  function handleDeleteExpense(id) {
    setExpenses(prev => prev.filter(exp => exp._id !== id));
  }

  const totalThisMonth = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);

  return (
    <div className="exp-page-bg">
      <div className="exp-root card">
        <div className="page-head">
          <div>
            <div className="page-title">Expenses</div>
            <div className="small">Add and manage your expenses</div>
          </div>
          <div className="small">Total: ₹{totalThisMonth}</div>
        </div>

        <form className="exp-form" onSubmit={handleAddExpense}>
          <div className="form-row">
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />

            <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <input
              className="input"
              style={{ width: 120 }}
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

            <button className="btn" type="submit">Add</button>
          </div>

          <input
            className="input"
            placeholder="Note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{ marginTop: 10 }}
          />
        </form>

        <div style={{ marginTop: 18 }}>
          <div className="small" style={{ marginBottom: 8 }}>This month's expenses</div>
          <div className="grid">
            {expenses.length === 0 && <div className="small">No expenses yet</div>}
            {expenses.map(exp => (
              <div key={exp._id} className="tx-row">
                <div className="tx-left">
                  <div style={{ width: 72, textAlign: "center" }}>{new Date(exp.date).toLocaleDateString()}</div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{exp.category}</div>
                    <div className="small">{exp.note}</div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  {String(exp._id).startsWith("local-") && <div className="unsynced">Unsynced</div>}
                  <div style={{ fontWeight: 800 }}>₹{exp.amount}</div>
                  <button type="button" className="btn clear-btn" onClick={() => handleDeleteExpense(exp._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}