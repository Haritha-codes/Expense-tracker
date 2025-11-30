import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import { Home, Wallet, CreditCard } from "lucide-react";

const Navbar = () => {
  const location = useLocation(); // highlight active link

  return (
    <nav className="navbar">
      <div className="logo">Expense Tracker</div>

      <div className="nav-right">
        <Link 
          to="/" 
          className={location.pathname === "/" ? "nav-link active" : "nav-link"}
        >
          <Home size={18} className="icon" />
          Dashboard
        </Link>

        <Link 
          to="/salary" 
          className={location.pathname === "/salary" ? "nav-link active" : "nav-link"}
        >
          <Wallet size={18} className="icon" />
          Salary
        </Link>

        <Link 
          to="/expenses" 
          className={location.pathname === "/expenses" ? "nav-link active" : "nav-link"}
        >
          <CreditCard size={18} className="icon" />
          Expenses
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;