const API_BASE_URL = process.env.REACT_APP_API || 'http://localhost:5000';

// Get auth token from localStorage
const getAuthToken = () => localStorage.getItem('awaaz_token');

// Common fetch wrapper
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();

  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  sendOTP: (phone) =>
    apiRequest('/api/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    }),

  loginWithPassword: (data) =>
    apiRequest('/api/auth/login-mock', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  verifyOTP: (data) =>
    apiRequest('/api/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  register: (data) =>
    apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getCurrentUser: () => apiRequest('/api/auth/me'),

  logout: () => {
    localStorage.removeItem('awaaz_token');
    localStorage.removeItem('awaaz_user');
    return Promise.resolve({ success: true });
  },
};

// Bills API
export const billsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/bills${queryString ? `?${queryString}` : ''}`);
  },

  getById: (id) => apiRequest(`/api/bills/${id}`),

  vote: (id, vote) =>
    apiRequest(`/api/bills/${id}/vote`, {
      method: 'POST',
      body: JSON.stringify({ vote }),
    }),

  getMyVote: (id) => apiRequest(`/api/bills/${id}/my-vote`),

  create: (data) =>
    apiRequest('/api/bills', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    apiRequest(`/api/bills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id) =>
    apiRequest(`/api/bills/${id}`, {
      method: 'DELETE',
    }),
};

// News API
export const newsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/news${queryString ? `?${queryString}` : ''}`);
  },

  getById: (id) => apiRequest(`/api/news/${id}`),

  create: (data) =>
    apiRequest('/api/news', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    apiRequest(`/api/news/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id) =>
    apiRequest(`/api/news/${id}`, {
      method: 'DELETE',
    }),
};

// Alerts API
export const alertsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/alerts${queryString ? `?${queryString}` : ''}`);
  },

  getById: (id) => apiRequest(`/api/alerts/${id}`),

  create: (data) =>
    apiRequest('/api/alerts', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    apiRequest(`/api/alerts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id) =>
    apiRequest(`/api/alerts/${id}`, {
      method: 'DELETE',
    }),
};

// Users API
export const usersAPI = {
  getProfile: () => apiRequest('/api/users/profile'),

  updateProfile: (data) =>
    apiRequest('/api/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  uploadPhoto: async (file) => {
    const token = getAuthToken();
    const formData = new FormData();
    formData.append('photo', file);

    const response = await fetch(`${API_BASE_URL}/api/users/profile/photo`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    return response.json();
  },

  getVotingHistory: () => apiRequest('/api/users/voting-history'),

  updateNotifications: (data) =>
    apiRequest('/api/users/preferences/notifications', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  updateLanguage: (language) =>
    apiRequest('/api/users/preferences/language', {
      method: 'PUT',
      body: JSON.stringify({ language }),
    }),

  deleteAccount: () =>
    apiRequest('/api/users/account', {
      method: 'DELETE',
    }),
};

// Comments API
export const commentsAPI = {
  getForBill: (billId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/comments/bill/${billId}${queryString ? `?${queryString}` : ''}`);
  },

  add: (data) =>
    apiRequest('/api/comments', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  like: (id) =>
    apiRequest(`/api/comments/${id}/like`, {
      method: 'POST',
    }),

  update: (id, content) =>
    apiRequest(`/api/comments/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ content }),
    }),

  delete: (id) =>
    apiRequest(`/api/comments/${id}`, {
      method: 'DELETE',
    }),
};

// Health check
export const healthCheck = () => apiRequest('/api/health');

// Admin API
export const adminAPI = {
  getStats: () => apiRequest('/api/admin/stats'),
  getReportedComments: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/admin/comments/reported${queryString ? `?${queryString}` : ''}`);
  },
  flagComment: (id, isFlagged) =>
    apiRequest(`/api/admin/comments/${id}/flag`, {
      method: 'PUT',
      body: JSON.stringify({ isFlagged }),
    }),
  deleteComment: (id) =>
    apiRequest(`/api/admin/comments/${id}`, {
      method: 'DELETE',
    }),
  suspendUser: (id, isSuspended, reason) =>
    apiRequest(`/api/admin/users/${id}/suspend`, {
      method: 'PUT',
      body: JSON.stringify({ isSuspended, reason }),
    }),
  makeAdmin: (id) =>
    apiRequest(`/api/admin/users/${id}/make-admin`, {
      method: 'PUT',
    }),
  closeVoting: (id) =>
    apiRequest(`/api/admin/bills/${id}/close-voting`, {
      method: 'PUT',
    }),
};

// Report comment
export const reportComment = (id) =>
  apiRequest(`/api/comments/${id}/report`, {
    method: 'POST',
  });

export default {
  auth: authAPI,
  bills: billsAPI,
  news: newsAPI,
  alerts: alertsAPI,
  users: usersAPI,
  comments: commentsAPI,
  admin: adminAPI,
  reportComment,
  healthCheck,
};
