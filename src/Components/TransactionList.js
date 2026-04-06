import React, { useContext, useState } from 'react';
import { FinanceContext } from '../Context/FinanceContext';

const TransactionList = () => {
  const { transactions, setTransactions, role } = useContext(FinanceContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredData = transactions.filter(t => {
    const matchesSearch = t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filter === 'all' || t.type === filter;
    return matchesSearch && matchesType;
  });

  const handleDelete = (id) => {
    if (role !== 'Admin') return;
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="card transaction-card">
      <div className="table-header">
        <h3>Transactions</h3>
        <div className="controls">
          <input 
            type="text" 
            placeholder="Search category..." 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
          <select onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      <div className="table-wrapper">
        {filteredData.length === 0 ? (
          <p className="empty-state">No transactions found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Amount</th>
                {role === 'Admin' && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {filteredData.map(t => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td><span className="badge">{t.category}</span></td>
                  <td className={t.type === 'income' ? 'text-success' : 'text-danger'}>
                    {t.type === 'income' ? '+' : '-'}${t.amount}
                  </td>
                  {role === 'Admin' && (
                    <td>
                      <button onClick={() => handleDelete(t.id)} className="btn-delete">Delete</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default TransactionList;