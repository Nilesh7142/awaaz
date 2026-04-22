import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfileScreen.css';

const ProfileScreen = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [activeSettingModal, setActiveSettingModal] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const fileInputRef = useRef(null);
  const [profile, setProfile] = useState({
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    state: 'Maharashtra',
    city: 'Mumbai',
    email: 'rahul.sharma@email.com'
  });
  const [editForm, setEditForm] = useState({ ...profile });
  
  // Settings states
  const [notifications, setNotifications] = useState({
    billUpdates: true,
    voteReminders: true,
    newsAlerts: true,
    comments: true,
    emergencyAlerts: true
  });
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  // Handle photo change
  const handlePhotoClick = () => {
    fileInputRef.current.click();
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    // In real app, clear auth state
    navigate('/login');
  };

  const handleSaveProfile = () => {
    setProfile({ ...editForm });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditForm({ ...profile });
    setIsEditing(false);
  };

  // Settings Modal Render
  const renderSettingsModal = () => {
    if (!activeSettingModal) return null;

    return (
      <div className="settings-modal-overlay" onClick={() => setActiveSettingModal(null)}>
        <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
          <div className="settings-modal-header">
            <button className="back-btn" onClick={() => setActiveSettingModal(null)}>
              ← Back
            </button>
            <h3>{activeSettingModal === 'notifications' && '🔔 Notifications'}
                {activeSettingModal === 'language' && '🌐 Language'}
                {activeSettingModal === 'privacy' && '🔒 Privacy'}
                {activeSettingModal === 'help' && '❓ Help & Support'}
                {activeSettingModal === 'terms' && '📄 Terms & Conditions'}</h3>
            <div style={{ width: 40 }}></div>
          </div>
          
          <div className="settings-modal-content">
            {/* Notifications Modal */}
            {activeSettingModal === 'notifications' && (
              <div className="notification-settings">
                <p className="settings-description">Manage how you receive updates and alerts</p>
                
                <div className="toggle-item">
                  <div className="toggle-info">
                    <span className="toggle-label">📋 Bill Updates</span>
                    <span className="toggle-desc">Get notified about new bills and policy changes</span>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={notifications.billUpdates}
                      onChange={() => setNotifications({...notifications, billUpdates: !notifications.billUpdates})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <span className="toggle-label">🗳️ Vote Reminders</span>
                    <span className="toggle-desc">Reminders for upcoming voting deadlines</span>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={notifications.voteReminders}
                      onChange={() => setNotifications({...notifications, voteReminders: !notifications.voteReminders})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <span className="toggle-label">📰 News Alerts</span>
                    <span className="toggle-desc">Breaking news and important updates</span>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={notifications.newsAlerts}
                      onChange={() => setNotifications({...notifications, newsAlerts: !notifications.newsAlerts})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <span className="toggle-label">💬 Comments & Replies</span>
                    <span className="toggle-desc">When someone replies to your comments</span>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={notifications.comments}
                      onChange={() => setNotifications({...notifications, comments: !notifications.comments})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <span className="toggle-label">🚨 Emergency Alerts</span>
                    <span className="toggle-desc">Critical alerts and crisis notifications</span>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={notifications.emergencyAlerts}
                      onChange={() => setNotifications({...notifications, emergencyAlerts: !notifications.emergencyAlerts})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            )}

            {/* Language Modal */}
            {activeSettingModal === 'language' && (
              <div className="language-settings">
                <p className="settings-description">Choose your preferred language</p>
                
                {['English', 'हिंदी (Hindi)', 'मराठी (Marathi)', 'தமிழ் (Tamil)', 'తెలుగు (Telugu)', 'ಕನ್ನಡ (Kannada)', 'বাংলা (Bengali)', 'ગુજરાતી (Gujarati)', 'ਪੰਜਾਬੀ (Punjabi)'].map((lang) => (
                  <button 
                    key={lang}
                    className={`language-option ${selectedLanguage === lang ? 'selected' : ''}`}
                    onClick={() => setSelectedLanguage(lang)}
                  >
                    <span>{lang}</span>
                    {selectedLanguage === lang && <span className="check-mark">✓</span>}
                  </button>
                ))}
              </div>
            )}

            {/* Privacy Modal */}
            {activeSettingModal === 'privacy' && (
              <div className="privacy-settings">
                <p className="settings-description">Manage your privacy and data settings</p>
                
                <div className="privacy-section">
                  <h4>🔐 Account Privacy</h4>
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <span className="toggle-label">Hide Voting History</span>
                      <span className="toggle-desc">Your votes won't be visible to others</span>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <span className="toggle-label">Anonymous Comments</span>
                      <span className="toggle-desc">Post comments without showing your name</span>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="privacy-section">
                  <h4>📊 Data & Analytics</h4>
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <span className="toggle-label">Usage Analytics</span>
                      <span className="toggle-desc">Help us improve by sharing usage data</span>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="privacy-actions">
                  <button className="btn btn-secondary btn-full">📥 Download My Data</button>
                  <button className="btn btn-danger btn-full">🗑️ Delete Account</button>
                </div>
              </div>
            )}

            {/* Help & Support Modal */}
            {activeSettingModal === 'help' && (
              <div className="help-settings">
                <p className="settings-description">Get help and find answers to your questions</p>
                
                <div className="help-options">
                  <button className="help-option">
                    <span className="help-icon">📖</span>
                    <div className="help-info">
                      <span className="help-title">FAQs</span>
                      <span className="help-desc">Frequently asked questions</span>
                    </div>
                    <span className="arrow">→</span>
                  </button>

                  <button className="help-option">
                    <span className="help-icon">📧</span>
                    <div className="help-info">
                      <span className="help-title">Contact Support</span>
                      <span className="help-desc">support@awaazapp.in</span>
                    </div>
                    <span className="arrow">→</span>
                  </button>

                  <button className="help-option">
                    <span className="help-icon">💬</span>
                    <div className="help-info">
                      <span className="help-title">Live Chat</span>
                      <span className="help-desc">Chat with our support team</span>
                    </div>
                    <span className="arrow">→</span>
                  </button>

                  <button className="help-option">
                    <span className="help-icon">🐛</span>
                    <div className="help-info">
                      <span className="help-title">Report a Bug</span>
                      <span className="help-desc">Help us fix issues</span>
                    </div>
                    <span className="arrow">→</span>
                  </button>

                  <button className="help-option">
                    <span className="help-icon">💡</span>
                    <div className="help-info">
                      <span className="help-title">Suggest a Feature</span>
                      <span className="help-desc">Share your ideas with us</span>
                    </div>
                    <span className="arrow">→</span>
                  </button>
                </div>

                <div className="app-version">
                  <span>App Version: 1.0.0</span>
                </div>
              </div>
            )}

            {/* Terms & Conditions Modal */}
            {activeSettingModal === 'terms' && (
              <div className="terms-settings">
                <div className="terms-content">
                  <h4>📜 Terms of Service</h4>
                  <p className="terms-date">Last updated: December 2025</p>
                  
                  <div className="terms-section">
                    <h5>1. Acceptance of Terms</h5>
                    <p>By accessing and using Awaaz App, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the app.</p>
                  </div>

                  <div className="terms-section">
                    <h5>2. User Responsibilities</h5>
                    <p>Users must provide accurate information during registration. You are responsible for maintaining the confidentiality of your account. Any activity under your account is your responsibility.</p>
                  </div>

                  <div className="terms-section">
                    <h5>3. Voting Policy</h5>
                    <p>All votes are anonymous and collected to represent public opinion. Votes cannot be changed once submitted. Results are aggregated and do not identify individual users.</p>
                  </div>

                  <div className="terms-section">
                    <h5>4. Content Guidelines</h5>
                    <p>Users must not post content that is harmful, abusive, defamatory, or illegal. We reserve the right to remove content and suspend accounts that violate these guidelines.</p>
                  </div>

                  <div className="terms-section">
                    <h5>5. Privacy</h5>
                    <p>Your privacy is important to us. Please review our Privacy Policy to understand how we collect and use your data.</p>
                  </div>

                  <div className="terms-section">
                    <h5>6. Disclaimer</h5>
                    <p>Awaaz App is a platform for civic engagement and does not guarantee any official action based on user votes. The app is for informational purposes only.</p>
                  </div>

                  <div className="terms-section">
                    <h5>7. Contact</h5>
                    <p>For questions about these terms, contact us at legal@awaazapp.in</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Edit Profile Modal
  if (isEditing) {
    return (
      <div className="profile-screen">
        <header className="profile-header">
          <button className="back-btn" onClick={handleCancelEdit}>
            ← Cancel
          </button>
          <h3>Edit Profile</h3>
          <button className="save-btn" onClick={handleSaveProfile}>
            Save
          </button>
        </header>

        <div className="edit-profile-content">
          <div className="profile-avatar-section">
            <div className="profile-avatar" onClick={handlePhotoClick}>
              {profilePhoto ? (
                <img src={profilePhoto} alt="Profile" className="avatar-image" />
              ) : (
                '👤'
              )}
              <div className="avatar-overlay">
                <span>📷</span>
              </div>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handlePhotoChange}
              accept="image/*"
              style={{ display: 'none' }}
            />
            <button className="change-photo-btn" onClick={handlePhotoClick}>📷 Change Photo</button>
          </div>

          <div className="edit-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                placeholder="Enter phone number"
                disabled
              />
              <span className="input-hint">📱 Phone number cannot be changed</span>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>State</label>
                <select
                  value={editForm.state}
                  onChange={(e) => setEditForm({ ...editForm, state: e.target.value })}
                >
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Punjab">Punjab</option>
                </select>
              </div>

              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  value={editForm.city}
                  onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                  placeholder="Enter your city"
                />
              </div>
            </div>
          </div>

          <div className="edit-actions">
            <button className="btn btn-primary btn-full" onClick={handleSaveProfile}>
              ✅ Save Changes
            </button>
            <button className="btn btn-secondary btn-full" onClick={handleCancelEdit}>
              ❌ Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-screen">
      {/* Header */}
      <header className="profile-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h3>Profile</h3>
        <div style={{ width: 40 }}></div>
      </header>

      {/* Profile Info */}
      <div className="profile-content">
        <div className="profile-avatar-section">
          <div className="profile-avatar" onClick={handlePhotoClick}>
            {profilePhoto ? (
              <img src={profilePhoto} alt="Profile" className="avatar-image" />
            ) : (
              '👤'
            )}
            <div className="avatar-overlay">
              <span>📷</span>
            </div>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoChange}
            accept="image/*"
            style={{ display: 'none' }}
          />
          <button className="change-photo-btn" onClick={handlePhotoClick}>📷 Change Photo</button>
        </div>

        <div className="profile-name-section">
          <h2>{profile.name}</h2>
          <p className="profile-location">📍 {profile.state} • {profile.city}</p>
        </div>

        {/* Stats */}
        <div className="profile-stats">
          <div className="stat-box">
            <span className="stat-number">23</span>
            <span className="stat-label">Bills Voted</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">8</span>
            <span className="stat-label">Comments</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">156</span>
            <span className="stat-label">Likes Received</span>
          </div>
        </div>

        {/* Profile Details */}
        <div className="profile-details">
          <h3>Personal Information</h3>
          
          <div className="detail-item">
            <span className="detail-icon">👤</span>
            <div className="detail-content">
              <span className="detail-label">Full Name</span>
              <span className="detail-value">{profile.name}</span>
            </div>
            <button className="edit-btn" onClick={() => setIsEditing(true)}>✏️</button>
          </div>

          <div className="detail-item">
            <span className="detail-icon">📱</span>
            <div className="detail-content">
              <span className="detail-label">Phone Number</span>
              <span className="detail-value">{profile.phone}</span>
            </div>
            <span className="verified-badge">✅ Verified</span>
          </div>

          <div className="detail-item">
            <span className="detail-icon">📧</span>
            <div className="detail-content">
              <span className="detail-label">Email</span>
              <span className="detail-value">{profile.email || 'Add email'}</span>
            </div>
            <button className="edit-btn" onClick={() => setIsEditing(true)}>✏️</button>
          </div>

          <div className="detail-item">
            <span className="detail-icon">📍</span>
            <div className="detail-content">
              <span className="detail-label">Location</span>
              <span className="detail-value">{profile.city}, {profile.state}</span>
            </div>
            <button className="edit-btn" onClick={() => setIsEditing(true)}>✏️</button>
          </div>
        </div>

        {/* Voting History */}
        <div className="voting-history">
          <h3>Recent Votes</h3>
          <div className="vote-history-list">
            <div className="vote-history-item">
              <span className="vote-icon yes">✔️</span>
              <div className="vote-info">
                <span className="vote-bill">Education Reform Bill 2025</span>
                <span className="vote-date">Dec 28, 2025</span>
              </div>
            </div>
            <div className="vote-history-item">
              <span className="vote-icon no">✖️</span>
              <div className="vote-info">
                <span className="vote-bill">Tax Amendment Bill</span>
                <span className="vote-date">Dec 25, 2025</span>
              </div>
            </div>
            <div className="vote-history-item">
              <span className="vote-icon neutral">●</span>
              <div className="vote-info">
                <span className="vote-bill">Infrastructure Development Act</span>
                <span className="vote-date">Dec 22, 2025</span>
              </div>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="settings-section">
          <h3>Settings</h3>
          
          <button className="settings-item" onClick={() => setActiveSettingModal('notifications')}>
            <span>🔔</span>
            <span>Notifications</span>
            <span className="arrow">→</span>
          </button>
          
          <button className="settings-item" onClick={() => setActiveSettingModal('language')}>
            <span>🌐</span>
            <span>Language</span>
            <span className="setting-value">{selectedLanguage.split(' ')[0]}</span>
            <span className="arrow">→</span>
          </button>
          
          <button className="settings-item" onClick={() => setActiveSettingModal('privacy')}>
            <span>🔒</span>
            <span>Privacy</span>
            <span className="arrow">→</span>
          </button>
          
          <button className="settings-item" onClick={() => setActiveSettingModal('help')}>
            <span>❓</span>
            <span>Help & Support</span>
            <span className="arrow">→</span>
          </button>
          
          <button className="settings-item" onClick={() => setActiveSettingModal('terms')}>
            <span>📄</span>
            <span>Terms & Conditions</span>
            <span className="arrow">→</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="profile-actions">
          <button className="btn btn-secondary btn-full" onClick={() => setIsEditing(true)}>
            ✏️ Edit Profile
          </button>
          <button className="btn btn-outline logout-btn btn-full" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Settings Modals */}
      {renderSettingsModal()}
    </div>
  );
};

export default ProfileScreen;
