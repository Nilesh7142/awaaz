import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomeScreen.css';

// News Categories (No voting - just updates)
const newsCategories = [
  { id: 'all', name: 'All News', icon: '🏠' },
  { id: 'business', name: 'Business', icon: '💼' },
  { id: 'tech', name: 'IT & Tech', icon: '💻' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'education', name: 'Education', icon: '📚' },
];

// Main sections for navigation
const sections = [
  { id: 'news', name: 'News', icon: '📰' },
  { id: 'bills', name: 'Bills & Policies', icon: '🗳️' },
  { id: 'crisis', name: 'Alerts', icon: '⚠️' },
];

// News Data (No voting - awareness/information only)
const newsData = [
  // Business News
  {
    id: 101,
    title: 'Stock Market Hits All-Time High',
    summary: 'Sensex crosses 85,000 mark for the first time. Banking and IT sectors lead the rally.',
    category: 'business',
    date: '2025-12-31',
    source: 'Economic Times',
    factChecked: true,
    trending: true,
  },
  {
    id: 102,
    title: 'RBI Monetary Policy Update',
    summary: 'Reserve Bank keeps repo rate unchanged at 6.5%. Focus on inflation control while supporting growth.',
    category: 'business',
    date: '2025-12-30',
    source: 'RBI Official',
    factChecked: true,
    trending: false,
  },
  {
    id: 103,
    title: 'Startup Funding Hits Record High',
    summary: 'Indian startups raised $15 billion in 2025, with fintech and AI sectors leading the charge.',
    category: 'business',
    date: '2025-12-28',
    source: 'Inc42',
    factChecked: true,
    trending: true,
  },
  // IT & Tech News
  {
    id: 201,
    title: 'India Launches Chandrayaan-4 Mission',
    summary: 'ISRO successfully launches Chandrayaan-4 with advanced lunar rover. Landing expected in 45 days.',
    category: 'tech',
    date: '2025-12-31',
    source: 'ISRO Official',
    factChecked: true,
    trending: true,
  },
  {
    id: 202,
    title: '5G Expansion to Rural Areas',
    summary: 'Telecom ministry announces 5G rollout plan for 50,000 villages by March 2026.',
    category: 'tech',
    date: '2025-12-28',
    source: 'DoT',
    factChecked: true,
    trending: false,
  },
  {
    id: 203,
    title: 'ChatGPT-5 Released with New Features',
    summary: 'OpenAI releases ChatGPT-5 with real-time video understanding and enhanced reasoning capabilities.',
    category: 'tech',
    date: '2025-12-27',
    source: 'TechCrunch',
    factChecked: true,
    trending: true,
  },
  // Sports News
  {
    id: 301,
    title: 'India Wins Border-Gavaskar Trophy',
    summary: 'Team India defeats Australia 3-1 in the test series. Jasprit Bumrah named Player of the Series.',
    category: 'sports',
    date: '2025-12-31',
    source: 'BCCI',
    factChecked: true,
    trending: true,
  },
  {
    id: 302,
    title: 'IPL 2026 Mega Auction Dates Announced',
    summary: 'BCCI confirms mega auction for February 2026. Two new teams to be added.',
    category: 'sports',
    date: '2025-12-30',
    source: 'BCCI',
    factChecked: true,
    trending: true,
  },
  {
    id: 303,
    title: 'Neeraj Chopra Breaks Javelin Record',
    summary: 'Olympic champion Neeraj Chopra throws 92.77m, breaking his own national record.',
    category: 'sports',
    date: '2025-12-28',
    source: 'Athletics Federation',
    factChecked: true,
    trending: false,
  },
  // Education News
  {
    id: 401,
    title: 'CBSE Board Exam Dates Released',
    summary: 'Class 10 and 12 board exams to begin from February 15, 2026. Datesheet available on official website.',
    category: 'education',
    date: '2025-12-31',
    source: 'CBSE Official',
    factChecked: true,
    trending: true,
  },
  {
    id: 402,
    title: 'UGC Announces New PhD Guidelines',
    summary: 'New guidelines reduce PhD duration to 3 years. Focus on quality research over paperwork.',
    category: 'education',
    date: '2025-12-29',
    source: 'UGC',
    factChecked: true,
    trending: false,
  },
  {
    id: 403,
    title: 'IIT JEE Advanced Results Declared',
    summary: 'IIT Delhi student tops JEE Advanced 2025. Over 50,000 students qualify for admission.',
    category: 'education',
    date: '2025-12-27',
    source: 'JEE Official',
    factChecked: true,
    trending: true,
  },
];

// Bills & Policies Data (Votable)
const billsData = [
  {
    id: 1,
    title: 'Education Reform Bill 2025',
    summary: 'A comprehensive bill aimed at modernizing the education system with focus on digital learning, teacher training, and inclusive education policies.',
    category: 'Education',
    date: '2025-12-28',
    votes: { yes: 154200, no: 42300, neutral: 21000 },
    trending: true,
    factChecked: true,
    source: 'Ministry of Education',
    sourceLink: 'https://education.gov.in',
  },
  {
    id: 2,
    title: 'Data Privacy Regulation Act',
    summary: 'New regulations to protect citizen data, establish consent frameworks, and impose penalties on data breaches by companies.',
    category: 'Technology',
    date: '2025-12-27',
    votes: { yes: 283400, no: 87200, neutral: 45200 },
    trending: true,
    factChecked: true,
    source: 'Ministry of Electronics & IT',
    sourceLink: 'https://meity.gov.in',
  },
  {
    id: 3,
    title: 'National Sports Policy 2025',
    summary: 'New policy focuses on grassroot development, sports infrastructure, and Olympic preparation with ₹10,000 Cr allocation.',
    category: 'Sports',
    date: '2025-12-29',
    votes: { yes: 280000, no: 21000, neutral: 19000 },
    trending: true,
    factChecked: true,
    source: 'Sports Ministry',
    sourceLink: 'https://yas.gov.in',
  },
  {
    id: 4,
    title: 'AI Regulation Framework Bill',
    summary: 'Government proposes new framework for AI usage in public services. Includes ethical guidelines and safety standards.',
    category: 'Technology',
    date: '2025-12-30',
    votes: { yes: 185000, no: 42000, neutral: 31000 },
    trending: true,
    factChecked: true,
    source: 'MeitY',
    sourceLink: 'https://meity.gov.in',
  },
  {
    id: 5,
    title: 'Cybersecurity Bill 2025',
    summary: 'New bill mandates cybersecurity standards for all digital businesses. Heavy penalties for non-compliance.',
    category: 'Cyber Security',
    date: '2025-12-27',
    votes: { yes: 158000, no: 39000, neutral: 22000 },
    trending: false,
    factChecked: true,
    source: 'CERT-In',
    sourceLink: 'https://cert-in.org.in',
  },
  {
    id: 6,
    title: 'Clean Energy Transition Bill',
    summary: 'Mandates 50% renewable energy in power mix by 2030. Subsidies for solar and wind projects.',
    category: 'Environment',
    date: '2025-12-26',
    votes: { yes: 312000, no: 28000, neutral: 45000 },
    trending: true,
    factChecked: true,
    source: 'Ministry of Power',
    sourceLink: 'https://powermin.gov.in',
  },
];

// Crisis & Emergency Data (No voting - awareness only)
const crisisData = [
  {
    id: 501,
    title: '🚨 Severe Flooding in Tamil Nadu',
    summary: 'Heavy rainfall causes flooding in Chennai and surrounding districts. Over 50,000 people evacuated to relief camps.',
    date: '2025-12-31',
    source: 'NDMA',
    severity: 'critical',
    helplines: ['NDRF Helpline: 1800-123-4567', 'State Helpline: 044-25670000'],
    status: 'ONGOING',
    affected: '12 Districts',
  },
  {
    id: 502,
    title: '⚠️ Cyber Attack Alert - Banking Sector',
    summary: 'Multiple reports of phishing attempts targeting bank customers. RBI advises customers to verify all messages.',
    date: '2025-12-30',
    source: 'RBI & CERT-In',
    severity: 'high',
    helplines: ['RBI Helpline: 14440', 'Cyber Crime: 1930'],
    status: 'ACTIVE',
    affected: 'All Banks',
  },
  {
    id: 503,
    title: '🏥 Dengue Outbreak Alert - Delhi NCR',
    summary: 'Health ministry issues advisory as dengue cases surge. Preventive measures and hospital preparedness increased.',
    date: '2025-12-28',
    source: 'Health Ministry',
    severity: 'high',
    helplines: ['Health Helpline: 104', 'AIIMS: 011-26588500'],
    status: 'ACTIVE',
    affected: 'Delhi NCR Region',
  },
  {
    id: 504,
    title: '📢 Cold Wave Warning - North India',
    summary: 'IMD predicts severe cold wave in Punjab, Haryana, and UP. Temperatures to drop below 4°C this week.',
    date: '2025-12-29',
    source: 'IMD',
    severity: 'medium',
    helplines: ['IMD Helpline: 1800-180-1717'],
    status: 'WARNING',
    affected: 'Punjab, Haryana, UP',
  },
];

const HomeScreen = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('news');
  const [activeNewsCategory, setActiveNewsCategory] = useState('all');
  const [userVotes, setUserVotes] = useState({});
  const [showCrisisAlert, setShowCrisisAlert] = useState(true);

  const handleVote = (billId, voteType) => {
    setUserVotes(prev => ({
      ...prev,
      [billId]: voteType
    }));
  };

  // Filter news based on category and search
  const filteredNews = newsData.filter(news => {
    const matchesCategory = activeNewsCategory === 'all' || news.category === activeNewsCategory;
    const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         news.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filter bills based on search
  const filteredBills = billsData.filter(bill => 
    bill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bill.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get critical crisis alerts (for banner)
  const criticalAlerts = crisisData.filter(c => c.severity === 'critical');

  // Calculate vote percentages
  const getVotePercentages = (votes) => {
    const total = votes.yes + votes.no + votes.neutral;
    return {
      yes: Math.round((votes.yes / total) * 100),
      no: Math.round((votes.no / total) * 100),
      neutral: Math.round((votes.neutral / total) * 100),
      total
    };
  };

  return (
    <div className="home-screen">
      {/* Crisis Alert Banner */}
      {showCrisisAlert && criticalAlerts.length > 0 && (
        <div className="crisis-banner">
          <div className="crisis-banner-content">
            <span className="crisis-icon">🚨</span>
            <div className="crisis-text">
              <strong>CRITICAL:</strong> {criticalAlerts[0].title.replace('🚨 ', '')}
            </div>
            <button className="crisis-read-more" onClick={() => setActiveSection('crisis')}>
              View →
            </button>
          </div>
          <button className="crisis-close" onClick={() => setShowCrisisAlert(false)}>×</button>
        </div>
      )}

      {/* Header */}
      <header className="home-header">
        <div className="header-logo">
          <span className="logo-text">Awaaz</span>
          <span className="logo-icon">📢</span>
        </div>
        <button className="profile-btn" onClick={() => navigate('/profile')}>
          <div className="avatar">👤</div>
        </button>
      </header>

      {/* Search Bar */}
      <div className="search-container">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search news, bills, alerts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Section Tabs */}
      <div className="section-tabs-container">
        <div className="section-tabs">
          {sections.map(section => (
            <button
              key={section.id}
              className={`section-tab ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => setActiveSection(section.id)}
            >
              <span className="section-icon">{section.icon}</span>
              <span className="section-name">{section.name}</span>
              {section.id === 'crisis' && criticalAlerts.length > 0 && (
                <span className="alert-badge">{crisisData.length}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ============ NEWS SECTION (No Voting) ============ */}
      {activeSection === 'news' && (
        <>
          {/* News Category Tabs */}
          <div className="category-tabs-container">
            <div className="category-tabs">
              {newsCategories.map(cat => (
                <button
                  key={cat.id}
                  className={`category-tab ${activeNewsCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveNewsCategory(cat.id)}
                >
                  <span className="cat-icon">{cat.icon}</span>
                  <span className="cat-name">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          <section className="news-section">
            <div className="section-header">
              <h2>
                {activeNewsCategory === 'all' 
                  ? '📰 Latest News' 
                  : `${newsCategories.find(c => c.id === activeNewsCategory)?.icon} ${newsCategories.find(c => c.id === activeNewsCategory)?.name}`
                }
              </h2>
              <span className="news-count">{filteredNews.length} articles</span>
            </div>

            <p className="section-subtitle">Stay informed with verified news updates</p>

            <div className="news-list">
              {filteredNews.map(news => (
                <div key={news.id} className="news-card news-only">
                  {/* Card Header */}
                  <div className="news-card-header">
                    <div className="news-tags">
                      <span className="news-category">
                        {newsCategories.find(c => c.id === news.category)?.icon} {news.category}
                      </span>
                      {news.trending && <span className="trending-tag">🔥 Trending</span>}
                    </div>
                    <span className="news-date">
                      {new Date(news.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="news-title">{news.title}</h3>
                  <p className="news-summary">{news.summary}</p>

                  {/* Source & Fact Check */}
                  <div className="news-meta">
                    <span className="source-info">📰 {news.source}</span>
                    {news.factChecked && <span className="fact-checked">✅ Verified</span>}
                  </div>

                  {/* Read More Button */}
                  <button 
                    className="read-more-btn"
                    onClick={() => navigate(`/bill/${news.id}`)}
                  >
                    Read More →
                  </button>
                </div>
              ))}
            </div>

            {filteredNews.length === 0 && (
              <div className="empty-state">
                <span className="empty-icon">🔍</span>
                <h3>No news found</h3>
                <p>Try adjusting your search or category</p>
              </div>
            )}
          </section>
        </>
      )}

      {/* ============ BILLS & POLICIES SECTION (With Voting) ============ */}
      {activeSection === 'bills' && (
        <section className="bills-section">
          <div className="section-header">
            <h2>🗳️ Bills & Policies</h2>
            <span className="news-count">{filteredBills.length} active bills</span>
          </div>

          <p className="section-subtitle">Your voice matters! Vote on active legislation</p>

          <div className="bills-list">
            {filteredBills.map(bill => {
              const percentages = getVotePercentages(bill.votes);
              const userVote = userVotes[bill.id];

              return (
                <div key={bill.id} className="bill-card">
                  {/* Bill Header */}
                  <div className="bill-card-header">
                    <div className="bill-tags">
                      <span className="bill-category">📋 {bill.category}</span>
                      {bill.trending && <span className="trending-tag">🔥 Trending</span>}
                    </div>
                    <span className="bill-date">
                      {new Date(bill.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="bill-title" onClick={() => navigate(`/bill/${bill.id}`)}>
                    {bill.title}
                  </h3>
                  <p className="bill-summary">{bill.summary}</p>

                  {/* Source Info */}
                  <div className="bill-source">
                    <span className="source-info">🏛️ {bill.source}</span>
                    {bill.factChecked && <span className="fact-checked">✅ Verified</span>}
                  </div>

                  {/* Vote Buttons */}
                  <div className="vote-section">
                    <div className="vote-buttons" onClick={(e) => e.stopPropagation()}>
                      <button 
                        className={`vote-btn vote-yes ${userVote === 'yes' ? 'active' : ''}`}
                        onClick={() => handleVote(bill.id, 'yes')}
                      >
                        <span className="vote-icon">✔️</span>
                        <span className="vote-text">Yes</span>
                        <span className="vote-hindi">(हाँ)</span>
                      </button>
                      <button 
                        className={`vote-btn vote-no ${userVote === 'no' ? 'active' : ''}`}
                        onClick={() => handleVote(bill.id, 'no')}
                      >
                        <span className="vote-icon">✖️</span>
                        <span className="vote-text">No</span>
                        <span className="vote-hindi">(नहीं)</span>
                      </button>
                      <button 
                        className={`vote-btn vote-neutral ${userVote === 'neutral' ? 'active' : ''}`}
                        onClick={() => handleVote(bill.id, 'neutral')}
                      >
                        <span className="vote-icon">●</span>
                        <span className="vote-text">Neutral</span>
                        <span className="vote-hindi">(तटस्थ)</span>
                      </button>
                    </div>

                    {/* Vote Progress Bar */}
                    <div className="vote-progress">
                      <div className="progress-bar">
                        <div className="progress-yes" style={{ width: `${percentages.yes}%` }}>
                          {percentages.yes > 10 && `${percentages.yes}%`}
                        </div>
                        <div className="progress-no" style={{ width: `${percentages.no}%` }}>
                          {percentages.no > 10 && `${percentages.no}%`}
                        </div>
                        <div className="progress-neutral" style={{ width: `${percentages.neutral}%` }}>
                          {percentages.neutral > 10 && `${percentages.neutral}%`}
                        </div>
                      </div>
                      <div className="vote-stats">
                        <span className="total-votes">👥 {percentages.total.toLocaleString()} votes</span>
                        <span className="vote-legend">
                          <span className="legend-yes">✔️ {percentages.yes}%</span>
                          <span className="legend-no">✖️ {percentages.no}%</span>
                          <span className="legend-neutral">● {percentages.neutral}%</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* View Details Button */}
                  <button 
                    className="view-details-btn"
                    onClick={() => navigate(`/bill/${bill.id}`)}
                  >
                    📖 View Details & Results →
                  </button>
                </div>
              );
            })}
          </div>

          {filteredBills.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">🗳️</span>
              <h3>No bills found</h3>
              <p>Try adjusting your search</p>
            </div>
          )}
        </section>
      )}

      {/* ============ CRISIS & EMERGENCY SECTION (No Voting) ============ */}
      {activeSection === 'crisis' && (
        <section className="crisis-section">
          <div className="section-header">
            <h2>⚠️ Crisis & Emergency Alerts</h2>
            <span className="news-count">{crisisData.length} active alerts</span>
          </div>

          <p className="section-subtitle">Stay safe with real-time emergency updates</p>

          <div className="crisis-list">
            {crisisData.map(crisis => (
              <div key={crisis.id} className={`crisis-card severity-${crisis.severity}`}>
                {/* Severity Badge */}
                <div className="crisis-severity-header">
                  <span className={`severity-badge ${crisis.severity}`}>
                    {crisis.severity === 'critical' && '🚨 CRITICAL'}
                    {crisis.severity === 'high' && '⚠️ HIGH ALERT'}
                    {crisis.severity === 'medium' && '📢 ADVISORY'}
                  </span>
                  <span className="crisis-status">{crisis.status}</span>
                </div>

                {/* Title & Summary */}
                <h3 className="crisis-title">{crisis.title}</h3>
                <p className="crisis-summary">{crisis.summary}</p>

                {/* Crisis Info */}
                <div className="crisis-info">
                  <div className="info-item">
                    <span className="info-label">📍 Affected:</span>
                    <span className="info-value">{crisis.affected}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">📰 Source:</span>
                    <span className="info-value">{crisis.source}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">📅 Updated:</span>
                    <span className="info-value">
                      {new Date(crisis.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>

                {/* Helplines */}
                {crisis.helplines && (
                  <div className="crisis-helplines">
                    <span className="helpline-label">📞 Emergency Helplines:</span>
                    <div className="helpline-list">
                      {crisis.helplines.map((line, idx) => (
                        <span key={idx} className="helpline-item">{line}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="crisis-actions">
                  <button className="btn-read-update" onClick={() => navigate(`/bill/${crisis.id}`)}>
                    📖 Read Full Update
                  </button>
                  <button className="btn-share-alert">
                    📤 Share Alert
                  </button>
                </div>

                {/* No Vote Notice */}
                <div className="no-vote-notice">
                  ℹ️ Crisis alerts are for awareness only. No voting required.
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button 
          className={`nav-item ${activeSection === 'news' ? 'active' : ''}`}
          onClick={() => setActiveSection('news')}
        >
          <span className="nav-icon">📰</span>
          <span>News</span>
        </button>
        <button 
          className={`nav-item ${activeSection === 'bills' ? 'active' : ''}`}
          onClick={() => setActiveSection('bills')}
        >
          <span className="nav-icon">🗳️</span>
          <span>Vote</span>
        </button>
        <button 
          className={`nav-item ${activeSection === 'crisis' ? 'active' : ''}`}
          onClick={() => setActiveSection('crisis')}
        >
          <span className="nav-icon">⚠️</span>
          <span>Alerts</span>
          {crisisData.filter(c => c.severity === 'critical').length > 0 && (
            <span className="nav-badge">!</span>
          )}
        </button>
        <button className="nav-item" onClick={() => navigate('/profile')}>
          <span className="nav-icon">👤</span>
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default HomeScreen;
