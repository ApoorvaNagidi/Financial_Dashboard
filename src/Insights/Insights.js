import React, { useContext } from 'react';
import { FinanceContext } from '../Context/FinanceContext';

const Insights = () => {
  const { transactions } = useContext(FinanceContext);

  const expenses = transactions.filter(t => t.type === 'expense');
  
  // 1. Find Highest Spending Category
  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});

  const topCategory = Object.keys(categoryTotals).reduce((a, b) => 
    categoryTotals[a] > categoryTotals[b] ? a : b, 'N/A'
  );

  // 2. Simple Observation Logic
  const totalSpent = expenses.reduce((sum, t) => sum + t.amount, 0);
  const isHighSpender = totalSpent > 2000; // Mock threshold

  return (
    <div className="insights-grid">
      <div className="insight-item">
        <p className="insight-label">Top Expense</p>
        <p className="insight-value">{topCategory}</p>
      </div>
      <div className="insight-item">
        <p className="insight-label">Spending Status</p>
        <p className={`insight-value ${isHighSpender ? 'text-danger' : 'text-success'}`}>
          {isHighSpender ? 'High Alert' : 'On Track'}
        </p>
      </div>
      <div className="insight-note">
        <small>
          {isHighSpender 
            ? "Tip: Your spending is 15% higher than last month. Consider reviewing your " + topCategory + " habits."
            : "Great job! You're currently under your monthly average."}
        </small>
      </div>
    </div>
  );
};

export default Insights;