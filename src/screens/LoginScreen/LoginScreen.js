import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';
import './LoginScreen.css';

const LoginScreen = () => {
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState('otp'); // 'otp' or 'password'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Password login state
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSendOtp = () => {
    if (phoneNumber.length >= 10) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setShowOtpInput(true);
      }, 1500);
    }
  };

  const handleVerifyOtp = () => {
    if (otp.length === 6) {
      setIsLoading(true);
      setTimeout(() => {
        navigate('/home');
      }, 1000);
    }
  };

  const handleEnterOtpManually = () => {
    setShowOtpInput(true);
  };

  const handlePasswordLogin = async () => {
    setError('');
    setIsLoading(true);
    try {
      const response = await authAPI.loginWithPassword({
        identifier,
        password
      });

      if (response.success) {
        localStorage.setItem('awaaz_token', response.token);
        localStorage.setItem('awaaz_user', JSON.stringify(response.user));
        navigate('/home');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="login-header">
        <div className="login-logo">
          <span className="logo-name">Awaaz</span>
          <span className="logo-icon">📢</span>
        </div>
      </div>

      <div className="login-content">
        <div className="login-tabs">
          <button
            className={`tab-btn ${loginMethod === 'otp' ? 'active' : ''}`}
            onClick={() => setLoginMethod('otp')}
          >
            OTP Login
          </button>
          <button
            className={`tab-btn ${loginMethod === 'password' ? 'active' : ''}`}
            onClick={() => setLoginMethod('password')}
          >
            Password Login
          </button>
        </div>

        {loginMethod === 'otp' ? (
          <>
            <h2 className="login-title">
              {showOtpInput ? 'Enter OTP' : 'Enter your phone number'}
            </h2>
            <p className="login-subtitle">
              {showOtpInput
                ? `We sent a 6-digit code to +91 ${phoneNumber}`
                : 'We will send you a one-time password'}
            </p>
          </>
        ) : (
          <>
            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Log in to continue to Awaaz</p>
          </>
        )}

        {loginMethod === 'otp' && (
          <>
            {!showOtpInput ? (
              <>
                <div className="phone-input-container">
                  <div className="country-code">
                    <span className="flag">🇮🇳</span>
                    <span>+91</span>
                  </div>
                  <input
                    type="tel"
                    className="phone-input"
                    placeholder="Enter phone number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    maxLength={10}
                  />
                </div>

                <button
                  className={`btn btn-primary btn-full send-otp-btn ${phoneNumber.length < 10 ? 'disabled' : ''}`}
                  onClick={handleSendOtp}
                  disabled={phoneNumber.length < 10 || isLoading}
                >
                  {isLoading ? (
                    <span className="btn-loader"></span>
                  ) : (
                    'Send OTP'
                  )}
                </button>

                <div className="login-divider">
                  <span>or continue with</span>
                </div>

                {/* Social Login Buttons */}
                <div className="social-login-buttons">
                  <button className="btn-social btn-google" onClick={() => navigate('/home')}>
                    <svg className="social-icon" viewBox="0 0 24 24" width="20" height="20">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span>Google</span>
                  </button>

                  <button className="btn-social btn-twitter" onClick={() => navigate('/home')}>
                    <svg className="social-icon" viewBox="0 0 24 24" width="20" height="20">
                      <path fill="#000000" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span>X (Twitter)</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="otp-input-container">
                  {[...Array(6)].map((_, index) => (
                    <input
                      key={index}
                      type="text"
                      className="otp-digit"
                      maxLength={1}
                      value={otp[index] || ''}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        const newOtp = otp.split('');
                        newOtp[index] = value;
                        setOtp(newOtp.join(''));

                        // Auto-focus next input
                        if (value && index < 5) {
                          const nextInput = e.target.nextSibling;
                          if (nextInput) nextInput.focus();
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Backspace' && !otp[index] && index > 0) {
                          const prevInput = e.target.previousSibling;
                          if (prevInput) prevInput.focus();
                        }
                      }}
                    />
                  ))}
                </div>

                <button
                  className={`btn btn-primary btn-full verify-btn ${otp.length < 6 ? 'disabled' : ''}`}
                  onClick={handleVerifyOtp}
                  disabled={otp.length < 6 || isLoading}
                >
                  {isLoading ? (
                    <span className="btn-loader"></span>
                  ) : (
                    'Verify & Continue'
                  )}
                </button>

                <button
                  className="resend-btn"
                  onClick={() => setShowOtpInput(false)}
                >
                  ← Change phone number
                </button>

                <p className="resend-text">
                  Didn't receive code? <button className="resend-link">Resend OTP</button>
                </p>
              </>
            )}
          </>
        )}

        {/* Password Login Form */}
        {loginMethod === 'password' && (
          <form className="password-login-form" onSubmit={(e) => { e.preventDefault(); handlePasswordLogin(); }}>
            <div className="input-group">
              <label>Email or Phone</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter email or phone"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button
              type="submit"
              className={`btn btn-primary btn-full login-btn ${(!identifier || !password) ? 'disabled' : ''}`}
              disabled={!identifier || !password || isLoading}
            >
              {isLoading ? (
                <span className="btn-loader"></span>
              ) : (
                'Login'
              )}
            </button>

            <div className="forgot-password">
              <button type="button" className="text-btn">Forgot Password?</button>
            </div>
          </form>
        )}
      </div>

      <div className="login-footer">
        <p>By continuing, you agree to our</p>
        <p><a href="#">Terms of Service</a> & <a href="#">Privacy Policy</a></p>
      </div>
    </div>
  );
};

export default LoginScreen;
