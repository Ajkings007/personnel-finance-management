import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axiosInstance from '../api/axios';
import './Transactions.css';

export const Transactions = () => {
  const location = useLocation();
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    type: 'Expense',
    description: '',
    account_id: '',
    category_id: '',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    fetchData();
    // Check if quick action from sidebar
    if (location.state?.quickActionType) {
      setShowForm(true);
      setFormData((prev) => ({
        ...prev,
        type: location.state.quickActionType,
      }));
    }
  }, [location.state]);

  const fetchData = async () => {
    try {
      const [transactionsRes, accountsRes, categoriesRes] = await Promise.all([
        axiosInstance.get('/transactions'),
        axiosInstance.get('/accounts'),
        axiosInstance.get('/categories'),
      ]);
      setTransactions(transactionsRes.data || []);
      setAccounts(accountsRes.data || []);
      setCategories(categoriesRes.data || []);
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/transactions', {
        amount: parseFloat(formData.amount),
        type: formData.type,
        description: formData.description,
        account_id: parseInt(formData.account_id),
        category_id: parseInt(formData.category_id),
        date: formData.date,
      });
      setFormData({
        amount: '',
        type: 'Expense',
        description: '',
        account_id: '',
        category_id: '',
        date: new Date().toISOString().split('T')[0],
      });
      setShowForm(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create transaction');
      console.error(err);
    }
  };

  const filteredCategories = categories.filter((c) => c.type === formData.type);

  if (loading) {
    return <div className="transactions loading">Loading transactions...</div>;
  }

  const isQuickAction = location.state?.quickActionType;
  const pageTitle = isQuickAction 
    ? `Add ${location.state.quickActionType}` 
    : 'Transactions';

  return (
    <div className="transactions">
      <div className="transactions-header">
        <h1>{pageTitle}</h1>
        {!isQuickAction && (
          <button
            className="btn-add"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Transaction'}
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      {(showForm || isQuickAction) && (
        <form className="transaction-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input
              id="description"
              type="text"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              placeholder="Transaction description"
            />
          </div>
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              required
              step="0.01"
              placeholder="0.00"
            />
          </div>
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
          </div>
          {!isQuickAction && (
            <div className="form-group">
              <label htmlFor="type">Type</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleInputChange}
              >
                <option>Income</option>
                <option>Expense</option>
              </select>
            </div>
          )}
          <div className="form-group">
            <label htmlFor="account_id">Account</label>
            <select
              id="account_id"
              name="account_id"
              value={formData.account_id}
              onChange={handleInputChange}
              required
            >
              <option value="">Select an account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="category_id">Category</label>
            <select
              id="category_id"
              name="category_id"
              value={formData.category_id}
              onChange={handleInputChange}
              required
            >
              <option value="">Select a category</option>
              {filteredCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary">
            {isQuickAction ? `Add ${formData.type}` : 'Add Transaction'}
          </button>
        </form>
      )}

      <div className="transactions-container">
        {transactions.length > 0 ? (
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
              {transactions.map((tx) => {
                const account = accounts.find((a) => a.id === tx.account_id);
                const category = categories.find((c) => c.id === tx.category_id);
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
                    <td>{category?.name || tx.category_name || 'Unknown'}</td>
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
          <p className="no-data">No transactions found. Add your first transaction!</p>
        )}
      </div>
    </div>
  );
};
