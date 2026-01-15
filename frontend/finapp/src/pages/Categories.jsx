import { useState, useEffect } from 'react';
import axiosInstance from '../api/axios';
import './Categories.css';

export const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Expense',
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axiosInstance.get('/categories');
      setCategories(response.data || []);
    } catch (err) {
      setError('Failed to fetch categories');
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
      await axiosInstance.post('/categories', {
        name: formData.name,
        type: formData.type,
      });
      setFormData({ name: '', type: 'Expense' });
      setShowForm(false);
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create category');
      console.error(err);
    }
  };

  if (loading) {
    return <div className="categories loading">Loading categories...</div>;
  }

  const expenseCategories = categories.filter((c) => c.type === 'Expense');
  const incomeCategories = categories.filter((c) => c.type === 'Income');

  return (
    <div className="categories">
      <div className="categories-header">
        <h1>Categories</h1>
        <button
          className="btn-add"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Category'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <form className="category-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Category Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="e.g., Groceries"
            />
          </div>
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
          <button type="submit" className="btn-primary">
            Create Category
          </button>
        </form>
      )}

      <div className="categories-container">
        <div className="category-section">
          <h2>Expense Categories</h2>
          {expenseCategories.length > 0 ? (
            <div className="category-list">
              {expenseCategories.map((category) => (
                <div key={category.id} className="category-badge expense">
                  {category.name}
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">No expense categories</p>
          )}
        </div>

        <div className="category-section">
          <h2>Income Categories</h2>
          {incomeCategories.length > 0 ? (
            <div className="category-list">
              {incomeCategories.map((category) => (
                <div key={category.id} className="category-badge income">
                  {category.name}
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">No income categories</p>
          )}
        </div>
      </div>
    </div>
  );
};
