import { useState, useEffect } from 'react';
import axiosInstance from '../api/axios';
import './Dashboard.css';

export const Dashboard = () => {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [accountsRes, transactionsRes] = await Promise.all([
        axiosInstance.get('/accounts'),
        axiosInstance.get('/transactions'),
      ]);
      setAccounts(accountsRes.data || []);
      setTransactions(transactionsRes.data || []);
    } catch (err) {
      setError('Failed to fetch dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard loading">Loading dashboard...</div>;
  }

  const totalBalance = accounts.reduce((sum, account) => sum + (account.balance || 0), 0);
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      {error && <div className="error-message">{error}</div>}

      <div className="summary-cards">
        <div className="card">
          <h3>Total Accounts</h3>
          <p className="card-value">{accounts.length}</p>
        </div>
        <div className="card">
          <h3>Total Balance</h3>
          <p className="card-value">₹{totalBalance.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>Recent Transactions</h3>
          <p className="card-value">{transactions.length}</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Transactions</h2>
        {recentTransactions.length > 0 ? (
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Account</th>
                <th>Category</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx) => {
                const account = accounts.find((a) => a.id === tx.account_id);
                return (
                  <tr key={tx.id}>
                    <td>{tx.description}</td>
                    <td>₹{tx.amount.toFixed(2)}</td>
                    <td>
                      <span className={`badge badge-${tx.type?.toLowerCase()}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td>{account?.name || 'Unknown'}</td>
                    <td>{tx.category_name || 'Unknown'}</td>
                    <td>
                      {tx.created_at 
                        ? new Date(tx.created_at).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit'
                          })
                        : 'N/A'
                      }
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p>No transactions yet</p>
        )}
      </div>

      <div className="dashboard-section">
        <h2>Your Accounts</h2>
        {accounts.length > 0 ? (
          <div className="accounts-grid">
            {accounts.map((account) => (
              <div key={account.id} className="account-card">
                <h3>{account.name}</h3>
                <p className="account-type">{account.type}</p>
                <p className="account-balance">Balance: ₹{account.balance.toFixed(2)}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No accounts created yet</p>
        )}
      </div>
    </div>
  );
};
