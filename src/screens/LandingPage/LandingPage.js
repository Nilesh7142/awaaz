import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const trendingBills = [
    { id: 1, title: 'Education Reform Bill 2025', yes: 71, no: 19, neutral: 10, votes: 21750 },
    { id: 2, title: 'Data Privacy Regulation', yes: 68, no: 21, neutral: 11, votes: 41580 },
    { id: 3, title: 'Clean Energy Initiative', yes: 78, no: 14, neutral: 8, votes: 40900 },
  ];

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="nav-logo">
          <span className="logo-text">Awaaz</span>
          <span className="logo-icon">📢</span>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#trending">Trending</a>
          <a href="#about">About</a>
          <button className="btn btn-outline" onClick={() => navigate('/login')}>
            Login
          </button>
        </div>
        <button className="mobile-menu-btn">☰</button>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">🇮🇳 India's Voice Platform</div>
          <h1>
            <span className="hero-icon">✔️</span>
            A W A A Z
            <span className="hero-icon">✖️</span>
          </h1>
          <p className="hero-tagline">Your Voice Matters</p>
          <p className="hero-description">
            Make your opinion count. Vote on bills, share your views, and see how India thinks. 
            Democracy starts with you.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
              Get Started 🚀
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/home')}>
              See Live Votes 📊
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-number">2.5M+</span>
              <span className="stat-label">Votes Cast</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">500K+</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">150+</span>
              <span className="stat-label">Bills Voted</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="phone-mockup">
            <div className="phone-screen">
              <div className="mock-header">
                <span>✔️ Awaaz ✖️</span>
              </div>
              <div className="mock-card">
                <div className="mock-tag">Education</div>
                <div className="mock-title">Education Reform Bill</div>
                <div className="mock-buttons">
                  <span className="mock-btn yes">✔️ Ha</span>
                  <span className="mock-btn no">✖️ Naa</span>
                  <span className="mock-btn neutral">● Neutral</span>
                </div>
              </div>
              <div className="mock-card small">
                <div className="mock-tag">Tech</div>
                <div className="mock-title">Data Privacy Act</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <h2>Why Awaaz?</h2>
        <p className="section-subtitle">Empowering citizens to participate in democracy</p>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🗳️</div>
            <h3>Vote Anonymously</h3>
            <p>Your votes are private and secure. Express your true opinion without any pressure.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Real-time Results</h3>
            <p>See how your state and the nation votes in real-time with detailed analytics.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔔</div>
            <h3>Stay Updated</h3>
            <p>Get notified about new bills and important legislative updates.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Public Discussion</h3>
            <p>Join the conversation. Share your views and learn from different perspectives.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Verified Sources</h3>
            <p>All bills are sourced from official government documents for accuracy.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>Multi-language</h3>
            <p>Available in Hindi, English, and 20+ regional languages.</p>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="trending-section" id="trending">
        <h2>🔥 Trending Votes</h2>
        <p className="section-subtitle">See what India is voting on right now</p>
        
        <div className="trending-grid">
          {trendingBills.map(bill => (
            <div key={bill.id} className="trending-card" onClick={() => navigate(`/bill/${bill.id}`)}>
              <h3>{bill.title}</h3>
              <div className="trending-bar">
                <div className="bar-segment yes" style={{ width: `${bill.yes}%` }}></div>
                <div className="bar-segment no" style={{ width: `${bill.no}%` }}></div>
                <div className="bar-segment neutral" style={{ width: `${bill.neutral}%` }}></div>
              </div>
              <div className="trending-labels">
                <span className="yes">✔️ {bill.yes}%</span>
                <span className="no">✖️ {bill.no}%</span>
                <span className="neutral">● {bill.neutral}%</span>
              </div>
              <div className="trending-votes">{bill.votes.toLocaleString()} votes</div>
              <button className="btn btn-outline btn-full">Vote Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to make your voice heard?</h2>
          <p>Join millions of Indians shaping the future of our nation.</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
            Start Voting Now →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>✔️</span>
              <span>Awaaz</span>
              <span>✖️</span>
            </div>
            <p>Your Voice Matters</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>Platform</h4>
              <a href="#">How it Works</a>
              <a href="#">View Bills</a>
              <a href="#">Results</a>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Contact</a>
              <a href="#">Careers</a>
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Transparency</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2025 Awaaz. Made with ❤️ for India.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
