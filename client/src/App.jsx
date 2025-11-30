import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Salary from "./Pages/SalaryPage";
import Expenses from "./Pages/ExpensesPage";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/salary" element={<Salary />} />
        <Route path="/expenses" element={<Expenses />} />
      </Routes>
    </Router>
  );
}