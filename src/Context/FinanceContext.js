import React, { createContext, useState, useEffect } from 'react';
import { initialTransactions } from './mockData';

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('fin_data');
    return saved ? JSON.parse(saved) : initialTransactions;
  });
  
  const [role, setRole] = useState('Admin'); // Admin or Viewer
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('fin_data', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (item) => {
    if (role !== 'Admin') return;
    setTransactions([item, ...transactions]);
  };

  return (
    <FinanceContext.Provider value={{ 
      transactions, setTransactions, role, setRole, addTransaction, 
      isDarkMode, setIsDarkMode 
    }}>
      {children}
    </FinanceContext.Provider>
  );
};