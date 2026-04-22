import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import './AdminPanel.css';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddBillModal, setShowAddBillModal] = useState(false);

  // Sample data
  const stats = {
    totalBills: 156,
    totalVotes: 2547890,
    todayActivity: 12453,
    flaggedComments: 23
  };

  const recentActivity = [
    { time: '2 min ago', action: 'New vote on Education Reform Bill', user: 'Anonymous' },
    { time: '5 min ago', action: 'Comment flagged for review', user: '@rahul_s' },
    { time: '12 min ago', action: 'New bill published: Tax Amendment', user: 'Admin' },
    { time: '25 min ago', action: 'User reported comment', user: '@priya_p' },
    { time: '1 hour ago', action: 'Bulk votes from Maharashtra region', user: 'System' },
  ];

  const votesTrend = [
    { day: 'Mon', votes: 45000 },
    { day: 'Tue', votes: 52000 },
    { day: 'Wed', votes: 48000 },
    { day: 'Thu', votes: 61000 },
    { day: 'Fri', votes: 55000 },
    { day: 'Sat', votes: 72000 },
    { day: 'Sun', votes: 68000 },
  ];

  const categoryData = [
    { name: 'Education', value: 35 },
    { name: 'Healthcare', value: 25 },
    { name: 'Economy', value: 20 },
    { name: 'Environment', value: 12 },
    { name: 'Technology', value: 8 },
  ];

  const billsList = [
    { id: 1, title: 'Education Reform Bill 2025', status: 'Active', votes: 21750, date: '2025-12-28' },
    { id: 2, title: 'Data Privacy Regulation', status: 'Active', votes: 41580, date: '2025-12-27' },
    { id: 3, title: 'Clean Energy Initiative', status: 'Active', votes: 40900, date: '2025-12-26' },
    { id: 4, title: 'Healthcare Access Bill', status: 'Draft', votes: 0, date: '2025-12-30' },
    { id: 5, title: 'Tax Amendment Bill', status: 'Closed', votes: 38200, date: '2025-12-20' },
  ];

  const flaggedComments = [
    { id: 1, user: '@rahul_s', comment: 'This is inappropriate content...', bill: 'Education Reform', reports: 5 },
    { id: 2, user: '@unknown_user', comment: 'Spam message with links...', bill: 'Data Privacy', reports: 12 },
    { id: 3, user: '@angry_voter', comment: 'Offensive language used...', bill: 'Tax Amendment', reports: 3 },
  ];

  const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'];

  const renderDashboard = () => (
    <div className="dashboard-content">
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card purple">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <span className="stat-value">{stats.totalBills}</span>
            <span className="stat-label">Total Bills Posted</span>
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon">🗳️</div>
          <div className="stat-info">
            <span className="stat-value">{(stats.totalVotes / 1000000).toFixed(2)}M</span>
            <span className="stat-label">Total Votes</span>
          </div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon">📈</div>
          <div className="stat-info">
            <span className="stat-value">{(stats.todayActivity / 1000).toFixed(1)}K</span>
            <span className="stat-label">Today's Activity</span>
          </div>
        </div>
        <div className="stat-card red">
          <div className="stat-icon">⚠️</div>
          <div className="stat-info">
            <span className="stat-value">{stats.flaggedComments}</span>
            <span className="stat-label">Flagged Comments</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        <div className="chart-card">
          <h3>Votes Trend (This Week)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={votesTrend}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="votes" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="chart-card">
          <h3>Bills by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="activity-card">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          {recentActivity.map((item, index) => (
            <div key={index} className="activity-item">
              <div className="activity-dot"></div>
              <div className="activity-content">
                <span className="activity-action">{item.action}</span>
                <span className="activity-meta">{item.user} • {item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAddBill = () => (
    <div className="add-bill-content">
      <h2>Add New Bill</h2>
      <form className="bill-form">
        <div className="form-group">
          <label>Bill Title</label>
          <input type="text" placeholder="Enter bill title" className="form-input" />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <select className="form-input">
              <option>Education</option>
              <option>Healthcare</option>
              <option>Economy</option>
              <option>Environment</option>
              <option>Technology</option>
              <option>Law & Order</option>
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select className="form-input">
              <option>Draft</option>
              <option>Active</option>
              <option>Closed</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label>Summary</label>
          <textarea rows={3} placeholder="Brief summary of the bill" className="form-input"></textarea>
        </div>
        
        <div className="form-group">
          <label>Full Description</label>
          <textarea rows={8} placeholder="Detailed description, key points, etc." className="form-input"></textarea>
        </div>
        
        <div className="form-group">
          <label>Source URL</label>
          <input type="url" placeholder="https://government.gov.in/bill/..." className="form-input" />
        </div>
        
        <div className="form-group">
          <label>Source Name</label>
          <input type="text" placeholder="e.g., Ministry of Education" className="form-input" />
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn btn-secondary">Save as Draft</button>
          <button type="submit" className="btn btn-primary">Publish Bill</button>
        </div>
      </form>
    </div>
  );

  const renderManageBills = () => (
    <div className="manage-bills-content">
      <div className="manage-header">
        <h2>Manage Bills</h2>
        <button className="btn btn-primary" onClick={() => setActiveTab('add-bill')}>+ Add New Bill</button>
      </div>
      
      <div className="filters-row">
        <select className="filter-select">
          <option>All Status</option>
          <option>Active</option>
          <option>Draft</option>
          <option>Closed</option>
        </select>
        <select className="filter-select">
          <option>All Categories</option>
          <option>Education</option>
          <option>Healthcare</option>
          <option>Economy</option>
        </select>
        <input type="search" placeholder="Search bills..." className="search-input" />
      </div>
      
      <div className="bills-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Status</th>
              <th>Votes</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {billsList.map(bill => (
              <tr key={bill.id}>
                <td>#{bill.id}</td>
                <td>{bill.title}</td>
                <td>
                  <span className={`status-badge ${bill.status.toLowerCase()}`}>
                    {bill.status}
                  </span>
                </td>
                <td>{bill.votes.toLocaleString()}</td>
                <td>{new Date(bill.date).toLocaleDateString()}</td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn edit">✏️</button>
                    <button className="action-btn view">👁️</button>
                    <button className="action-btn delete">🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="reports-content">
      <h2>Reports & Analytics</h2>
      
      <div className="report-cards">
        <div className="report-card">
          <h3>📊 Voting Report</h3>
          <p>Download detailed voting data with state-wise breakdown</p>
          <div className="report-actions">
            <button className="btn btn-outline">Download PDF</button>
            <button className="btn btn-outline">Download CSV</button>
          </div>
        </div>
        
        <div className="report-card">
          <h3>👥 User Analytics</h3>
          <p>User engagement metrics and demographics</p>
          <div className="report-actions">
            <button className="btn btn-outline">Download PDF</button>
            <button className="btn btn-outline">Download CSV</button>
          </div>
        </div>
        
        <div className="report-card">
          <h3>📈 Trend Analysis</h3>
          <p>Historical voting patterns and predictions</p>
          <div className="report-actions">
            <button className="btn btn-outline">Download PDF</button>
            <button className="btn btn-outline">Download CSV</button>
          </div>
        </div>
      </div>

      <div className="flagged-section">
        <h3>⚠️ Flagged Comments ({flaggedComments.length})</h3>
        <div className="flagged-list">
          {flaggedComments.map(comment => (
            <div key={comment.id} className="flagged-item">
              <div className="flagged-header">
                <span className="flagged-user">{comment.user}</span>
                <span className="flagged-bill">on {comment.bill}</span>
                <span className="report-count">🚩 {comment.reports} reports</span>
              </div>
              <p className="flagged-text">{comment.comment}</p>
              <div className="flagged-actions">
                <button className="btn btn-secondary btn-sm">Dismiss</button>
                <button className="btn btn-primary btn-sm" style={{ background: 'var(--vote-no)' }}>Remove Comment</button>
                <button className="btn btn-primary btn-sm" style={{ background: '#333' }}>Ban User</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="admin-panel">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <span className="logo-text">Awaaz</span>
          <span className="logo-icon">📢</span>
          <span className="admin-badge">Admin</span>
        </div>
        
        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <span className="nav-icon">📊</span>
            Dashboard
          </button>
          <button 
            className={`nav-item ${activeTab === 'add-bill' ? 'active' : ''}`}
            onClick={() => setActiveTab('add-bill')}
          >
            <span className="nav-icon">➕</span>
            Add Bill
          </button>
          <button 
            className={`nav-item ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            <span className="nav-icon">📋</span>
            Manage Bills
          </button>
          <button 
            className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <span className="nav-icon">📈</span>
            Reports
          </button>
        </nav>
        
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={() => navigate('/login')}>
            <span>🚪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <h1>
            {activeTab === 'dashboard' && 'Dashboard'}
            {activeTab === 'add-bill' && 'Add New Bill'}
            {activeTab === 'manage' && 'Manage Bills'}
            {activeTab === 'reports' && 'Reports & Analytics'}
          </h1>
          <div className="header-right">
            <span className="date">{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <div className="admin-avatar">👤</div>
          </div>
        </header>

        <div className="admin-content">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'add-bill' && renderAddBill()}
          {activeTab === 'manage' && renderManageBills()}
          {activeTab === 'reports' && renderReports()}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
