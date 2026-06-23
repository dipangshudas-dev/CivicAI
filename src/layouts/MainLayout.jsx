import { Outlet, Link } from 'react-router-dom';
import './MainLayout.css';

export default function MainLayout() {
  return (
    <div className="main-layout">
      <header className="main-header">
        <div className="container header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🌿</span>
            <span className="logo-text">CivicAI</span>
          </Link>
          <nav className="main-nav">
            <Link to="/login" className="btn btn-outline">Sign In</Link>
            <Link to="/register" className="btn btn-primary">Join Now</Link>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="main-footer">
        <div className="container">
          <p>&copy; 2026 CivicAI. Empowering Action through Clarity and Trust.</p>
        </div>
      </footer>
    </div>
  );
}
