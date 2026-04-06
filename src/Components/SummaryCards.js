import React, { useContext } from 'react';
import { FinanceContext } from '../Context/FinanceContext';

const SummaryCards = () => {
  const { transactions } = useContext(FinanceContext);

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expenses;

  return (
    <div className="summary-container">
      <div className="card summary-card">
        <span>Total Balance</span>
        <h2 style={{ color: 'var(--accent-color)' }}>${balance.toLocaleString()}</h2>
      </div>
      <div className="card summary-card">
        <span>Income</span>
        <h2 style={{ color: 'var(--success)' }}>+${income.toLocaleString()}</h2>
      </div>
      <div className="card summary-card">
        <span>Expenses</span>
        <h2 style={{ color: 'var(--danger)' }}>-${expenses.toLocaleString()}</h2>
      </div>
    </div>
  );
};

export default SummaryCards;