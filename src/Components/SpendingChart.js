import React, { useContext } from 'react';
import { FinanceContext } from '../Context/FinanceContext';

const SpendingChart = () => {
  const { transactions } = useContext(FinanceContext);

  // Grouping expenses by category
  const categories = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const totalExpense = Object.values(categories).reduce((a, b) => a + b, 0);

  return (
    <div className="chart-container">
      {Object.entries(categories).map(([name, value]) => {
        const percentage = ((value / totalExpense) * 100).toFixed(0);
        return (
          <div key={name} className="chart-row">
            <div className="chart-label">
              <span>{name}</span>
              <span>{percentage}%</span>
            </div>
            <div className="bar-bg">
              <div 
                className="bar-fill" 
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SpendingChart;