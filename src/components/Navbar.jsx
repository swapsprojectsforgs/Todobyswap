import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">✦</span>
          <span className="logo-text">TodoFlow</span>
        </Link>
        <div className="nav-links">
          {user ? (
            <>
              <span className="nav-user">👋 {user.username}</span>
              <Link to="/app" className={`nav-btn ${location.pathname === '/app' ? 'active' : ''}`}>
                Dashboard
              </Link>
              <button onClick={logout} className="nav-btn logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className={`nav-btn ${location.pathname === '/login' ? 'active' : ''}`}>Login</Link>
              <Link to="/signup" className="nav-btn nav-btn-primary">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
