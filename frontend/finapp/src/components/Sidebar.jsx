import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

export const Sidebar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleQuickAction = (type) => {
    navigate('/transactions', { state: { quickActionType: type } });
  };

  if (!isAuthenticated || ['/login', '/register'].includes(location.pathname)) {
    return null;
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-logo">💰 FinApp</h1>
      </div>

      <nav className="sidebar-menu">
        <Link
          to="/dashboard"
          className={`menu-item ${location.pathname === '/dashboard' ? 'active' : ''}`}
        >
          <span className="menu-icon">📊</span>
          <span className="menu-text">Dashboard</span>
        </Link>

        <div className="menu-section-title">Quick Actions</div>

        <button
          className="menu-item quick-action"
          onClick={() => handleQuickAction('Income')}
        >
          <span className="menu-icon">💰</span>
          <span className="menu-text">Add Income</span>
        </button>

        <button
          className="menu-item quick-action"
          onClick={() => handleQuickAction('Expense')}
        >
          <span className="menu-icon">💸</span>
          <span className="menu-text">Add Expense</span>
        </button>

        <div className="menu-section-title">Management</div>

        <Link
          to="/categories"
          className={`menu-item ${location.pathname === '/categories' ? 'active' : ''}`}
        >
          <span className="menu-icon">📂</span>
          <span className="menu-text">Categories</span>
        </Link>

        <Link
          to="/transactions"
          className={`menu-item ${location.pathname === '/transactions' ? 'active' : ''}`}
        >
          <span className="menu-icon">📋</span>
          <span className="menu-text">Transactions</span>
        </Link>

        <Link
          to="/accounts"
          className={`menu-item ${location.pathname === '/accounts' ? 'active' : ''}`}
        >
          <span className="menu-icon">🏦</span>
          <span className="menu-text">Accounts</span>
        </Link>

        <div className="menu-divider"></div>

        <button onClick={handleLogout} className="menu-item logout-btn">
          <span className="menu-icon">🚪</span>
          <span className="menu-text">Logout</span>
        </button>
      </nav>
    </aside>
  );
};
