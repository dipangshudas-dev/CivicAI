import { Link } from 'react-router-dom';
import { Camera, MapPin, Zap, ShieldCheck } from 'lucide-react';
import './LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Fix Your Neighborhood, One Tap at a Time</h1>
            <p className="hero-subtitle">
              CivicAI is a community empowerment platform that turns reporting public infrastructure issues into a transparent, instant, and verified resolution process.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">Get Started</Link>
              <a href="#how-it-works" className="btn btn-outline btn-lg">Learn More</a>
            </div>
          </div>
          <div className="hero-image-placeholder">
            {/* Interactive Demo Mockup Placeholder */}
            <div className="glass-card mockup-card">
              <div className="mockup-header">
                <span className="dot bg-danger"></span>
                <span className="dot bg-warning"></span>
                <span className="dot bg-success"></span>
              </div>
              <div className="mockup-body">
                <div className="mockup-image">
                  <Camera size={48} className="text-gray" />
                </div>
                <div className="mockup-ai-pill">
                  <Zap size={16} /> AI Detected: Pothole (High Priority)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats bg-secondary">
        <div className="container stats-grid">
          <div className="stat-item">
            <h2 className="stat-number">1,204</h2>
            <p className="stat-label">Issues Resolved</p>
          </div>
          <div className="stat-item">
            <h2 className="stat-number">&lt; 48h</h2>
            <p className="stat-label">Avg. Resolution Speed</p>
          </div>
          <div className="stat-item">
            <h2 className="stat-number">500+</h2>
            <p className="stat-label">Active Volunteers</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="features container">
        <h2 className="section-title text-center">How CivicAI Works</h2>
        <div className="features-grid">
          <div className="feature-card card">
            <div className="feature-icon bg-primary-light">
              <Camera size={24} className="text-primary" />
            </div>
            <h3>1. Snap a Photo</h3>
            <p>Take a quick photo of the issue. Our AI automatically classifies the problem and priority.</p>
          </div>
          <div className="feature-card card">
            <div className="feature-icon bg-primary-light">
              <MapPin size={24} className="text-primary" />
            </div>
            <h3>2. Auto Location</h3>
            <p>The system automatically pins the location and checks for existing duplicate reports.</p>
          </div>
          <div className="feature-card card">
            <div className="feature-icon bg-primary-light">
              <ShieldCheck size={24} className="text-primary" />
            </div>
            <h3>3. Verified Fix</h3>
            <p>Contractors upload an "after" photo which is verified by AI before the ticket is closed.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta text-center">
        <div className="container">
          <h2>Ready to improve your city?</h2>
          <p>Join hundreds of other citizens making a real difference today.</p>
          <Link to="/register" className="btn btn-primary btn-lg mt-3">Join the Movement</Link>
        </div>
      </section>
    </div>
  );
}
