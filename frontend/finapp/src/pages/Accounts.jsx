import { useState, useEffect } from 'react';
import axiosInstance from '../api/axios';
import './Accounts.css';

export const Accounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Checking',
    balance: '',
  });

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await axiosInstance.get('/accounts');
      setAccounts(response.data || []);
    } catch (err) {
      setError('Failed to fetch accounts');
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
      await axiosInstance.post('/accounts', {
        name: formData.name,
        type: formData.type,
        balance: parseFloat(formData.balance) || 0,
      });
      setFormData({ name: '', type: 'Checking', balance: '' });
      setShowForm(false);
      fetchAccounts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create account');
      console.error(err);
    }
  };

  if (loading) {
    return <div className="accounts loading">Loading accounts...</div>;
  }

  return (
    <div className="accounts">
      <div className="accounts-header">
        <h1>Accounts</h1>
        <button
          className="btn-add"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Account'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <form className="account-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Account Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="e.g., My Checking Account"
            />
          </div>
          <div className="form-group">
            <label htmlFor="type">Account Type</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleInputChange}
            >
              <option>Checking</option>
              <option>Savings</option>
              <option>Credit Card</option>
              <option>Loan</option>
              <option>Investment</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="balance">Initial Balance</label>
            <input
              id="balance"
              type="number"
              name="balance"
              value={formData.balance}
              onChange={handleInputChange}
              step="0.01"
              placeholder="0.00"
            />
          </div>
          <button type="submit" className="btn-primary">
            Create Account
          </button>
        </form>
      )}

      <div className="accounts-list">
        {accounts.length > 0 ? (
          <div className="accounts-grid">
            {accounts.map((account) => (
              <div key={account.id} className="account-item">
                <h3>{account.name}</h3>
                <p className="account-type">{account.type}</p>
                <p className="account-balance">₹{account.balance.toFixed(2)}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-data">No accounts found. Create your first account!</p>
        )}
      </div>
    </div>
  );
};
