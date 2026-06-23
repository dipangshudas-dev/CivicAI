import { Outlet, Link } from 'react-router-dom';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-container">
        <div className="auth-header">
          <Link to="/" className="logo">
            <span className="logo-icon">🌿</span>
            <span className="logo-text">CivicAI</span>
          </Link>
        </div>
        <div className="card auth-card">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
