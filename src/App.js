import React, { useState, useEffect } from "react";
import { FinanceContext } from "./Context/FinanceContext";
import { initialTransactions } from "./Context/mockData";
import SummaryCards from "./Components/SummaryCards";
import TransactionList from "./Components/TransactionList";
import SpendingChart from "./Components/SpendingChart";
import Insights from "./Insights/Insights";
import "./App.css";

function App() {
  // --- State Management ---
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("fin_data");
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [role, setRole] = useState("Admin");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem("fin_data", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  // --- Actions ---
  const addTransaction = (newTx) => {
    if (role !== "Admin") return;
    setTransactions([newTx, ...transactions]);
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        setTransactions,
        role,
        setRole,
        addTransaction,
        isDarkMode,
      }}
    >
      <div className={`app-container ${isDarkMode ? "dark" : ""}`}>
        {/* Navigation / Header */}
        <nav className="top-nav">
          <div className="nav-brand">
            <h1>
              <span role="img" aria-label="money">
                💰
              </span>{" "}
              FinTrack
            </h1>
          </div>

          <div className="nav-controls">
            <div className="role-switcher">
              <label>Mode:</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Admin">Admin (Full Access)</option>
                <option value="Viewer">Viewer (Read Only)</option>
              </select>
            </div>

            <button onClick={toggleTheme} className="theme-toggle">
              {isDarkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </nav>

        {/* Dashboard Body */}
        <main className="dashboard-content">
          {/* Section 1: Top Level Summary */}
          <section className="dashboard-row">
            <SummaryCards />
          </section>

          {/* Section 2: Visuals & Insights */}
          <section className="dashboard-grid">
            <div className="card visualization-card">
              <h3>Spending Patterns</h3>
              <SpendingChart />
            </div>

            <div className="card insights-card">
              <h3>AI Insights</h3>
              <Insights />
            </div>
          </section>

          {/* Section 3: Data Table */}
          <section className="dashboard-row">
            <TransactionList />
          </section>
        </main>

        <footer className="footer">
          <p>
            FinTrack Dashboard &copy; 2026 | Role: <strong>{role}</strong>
          </p>
        </footer>
      </div>
    </FinanceContext.Provider>
  );
}

export default App;
