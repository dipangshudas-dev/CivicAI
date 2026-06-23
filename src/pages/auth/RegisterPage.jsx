import { Link, useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Placeholder register action
    navigate('/dashboard');
  };

  return (
    <div>
      <h2 className="auth-title">Join CivicAI</h2>
      <form onSubmit={handleRegister}>
        <div className="input-group">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" placeholder="Priya Sharma" required />
        </div>
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="you@example.com" required />
        </div>
        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="••••••••" required />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>
          Create Account
        </button>
      </form>
      <div className="auth-footer">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </div>
  );
}
