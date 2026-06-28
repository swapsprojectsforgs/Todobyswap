import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Landing() {
  const { user } = useAuth();

  return (
    <main className="landing">
      <div className="landing-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>
      <div className="landing-content">
        <div className="landing-badge">✨ Your productivity hub</div>
        <h1 className="landing-title">
          Organize your <span className="gradient-text">chaos</span>
          <br />
          into clarity
        </h1>
        <p className="landing-sub">
          Beautiful, fast, and intuitive task management that adapts to your workflow.
          Stay organized, stay ahead.
        </p>
        <div className="landing-actions">
          {user ? (
            <Link to="/app" className="btn-primary">Go to Dashboard →</Link>
          ) : (
            <>
              <Link to="/signup" className="btn-primary">Start Free →</Link>
              <Link to="/login" className="btn-secondary">Sign In</Link>
            </>
          )}
        </div>
        <div className="landing-features">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Smart Tasks</h3>
            <p>Create, organize, and track tasks with ease</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure</h3>
            <p>Your data is encrypted and safe with us</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Real-time sync across all your devices</p>
          </div>
        </div>
      </div>
    </main>
  );
}
