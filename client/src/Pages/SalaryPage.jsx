// client/src/Pages/SalaryPage.jsx
import React, { useEffect, useState } from "react";
import { saveToLocal, loadFromLocal } from "../utils/localStorage";
import "./SalaryPage.css";

function currentMonthKey() {
  return new Date().toISOString().slice(0, 7); // "YYYY-MM"
}

export default function SalaryPage() {
  const [month, setMonth] = useState(currentMonthKey());
  const [amount, setAmount] = useState(() => {
    const cached = loadFromLocal("salary_current", null);
    if (cached && cached.month === currentMonthKey()) {
      return String(cached.amount || "");
    }
    return "";
  });

  useEffect(() => {
    const payload = { month, amount: amount === "" ? null : Number(amount), updatedAt: new Date().toISOString() };
    saveToLocal("salary_current", payload);
  }, [month, amount]);

  function handleSave() {
    alert(`Saved salary ₹${amount || 0} for ${month}`);
  }

  return (
    <div className="salary-page-bg">  {/* page wrapper with gradient */}
      <div className="salary-root card"> {/* glass box */}
        <div className="page-head">
          <div>
            <div className="page-title">Salary</div>
            <div className="small">Set or update monthly salary</div>
          </div>
        </div>

        <div className="salary-form">
          <label className="small">Month (YYYY-MM)</label>
          <input className="input" value={month} onChange={e => setMonth(e.target.value)} />

          <label className="small" style={{ marginTop: 10 }}>Amount (₹)</label>
          <input
            className="input"
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="Enter amount"
          />

          <div style={{ marginTop: 12 }}>
            <button className="btn" onClick={handleSave}>Save Salary</button>
          </div>
        </div>
      </div>
    </div>
  );
}