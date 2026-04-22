import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import './ResultsScreen.css';

// Sample data
const billsResults = {
  1: {
    id: 1,
    title: 'Education Reform Bill 2025',
    totalVotes: 21750,
    votes: { yes: 15420, no: 4230, neutral: 2100 },
    stateData: [
      { state: 'Maharashtra', yes: 3200, no: 890, neutral: 420 },
      { state: 'Delhi', yes: 2100, no: 560, neutral: 290 },
      { state: 'Karnataka', yes: 1890, no: 520, neutral: 280 },
      { state: 'Tamil Nadu', yes: 1650, no: 430, neutral: 210 },
      { state: 'Gujarat', yes: 1420, no: 380, neutral: 190 },
    ]
  },
  2: {
    id: 2,
    title: 'Data Privacy Regulation Act',
    totalVotes: 41580,
    votes: { yes: 28340, no: 8720, neutral: 4520 },
    stateData: [
      { state: 'Karnataka', yes: 5200, no: 1200, neutral: 680 },
      { state: 'Maharashtra', yes: 4800, no: 1400, neutral: 720 },
      { state: 'Delhi', yes: 3600, no: 980, neutral: 490 },
      { state: 'Telangana', yes: 2900, no: 820, neutral: 410 },
      { state: 'Tamil Nadu', yes: 2400, no: 690, neutral: 340 },
    ]
  }
};

const COLORS = ['#22c55e', '#ef4444', '#f59e0b'];

const ResultsScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedState, setSelectedState] = useState('All');

  const results = billsResults[id] || billsResults[1];
  const { votes, totalVotes, title, stateData } = results;

  const yesPercent = Math.round((votes.yes / totalVotes) * 100);
  const noPercent = Math.round((votes.no / totalVotes) * 100);
  const neutralPercent = Math.round((votes.neutral / totalVotes) * 100);

  const pieData = [
    { name: 'Ha (Yes)', value: votes.yes, percent: yesPercent },
    { name: 'Naa (No)', value: votes.no, percent: noPercent },
    { name: 'Neutral', value: votes.neutral, percent: neutralPercent }
  ];

  const states = ['All', ...stateData.map(s => s.state)];

  return (
    <div className="results-screen">
      {/* Header */}
      <header className="results-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h3>Results</h3>
        <button className="share-btn">📤</button>
      </header>

      {/* Content */}
      <main className="results-content">
        <div className="results-title-section">
          <p className="results-label">Results for:</p>
          <h2>{title}</h2>
          <p className="total-votes">{totalVotes.toLocaleString()} total votes</p>
        </div>

        {/* Pie Chart */}
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => value.toLocaleString()}
                contentStyle={{
                  background: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend / Stats */}
        <div className="results-stats">
          <div className="stat-item yes">
            <div className="stat-icon">✔️</div>
            <div className="stat-info">
              <span className="stat-label">Ha (Yes)</span>
              <span className="stat-value">{yesPercent}%</span>
              <span className="stat-count">{votes.yes.toLocaleString()} votes</span>
            </div>
            <div className="stat-bar">
              <div className="bar-fill" style={{ width: `${yesPercent}%` }}></div>
            </div>
          </div>

          <div className="stat-item no">
            <div className="stat-icon">✖️</div>
            <div className="stat-info">
              <span className="stat-label">Naa (No)</span>
              <span className="stat-value">{noPercent}%</span>
              <span className="stat-count">{votes.no.toLocaleString()} votes</span>
            </div>
            <div className="stat-bar">
              <div className="bar-fill" style={{ width: `${noPercent}%` }}></div>
            </div>
          </div>

          <div className="stat-item neutral">
            <div className="stat-icon">●</div>
            <div className="stat-info">
              <span className="stat-label">Neutral</span>
              <span className="stat-value">{neutralPercent}%</span>
              <span className="stat-count">{votes.neutral.toLocaleString()} votes</span>
            </div>
            <div className="stat-bar">
              <div className="bar-fill" style={{ width: `${neutralPercent}%` }}></div>
            </div>
          </div>
        </div>

        {/* State Filter */}
        <div className="state-filter-section">
          <h3>📍 Filter by State</h3>
          <select 
            className="state-select"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
          >
            {states.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        {/* State-wise Results */}
        <div className="state-results">
          <h3>State-wise Breakdown</h3>
          <div className="state-list">
            {stateData.map(state => {
              const stateTotal = state.yes + state.no + state.neutral;
              const stateYes = Math.round((state.yes / stateTotal) * 100);
              return (
                <div key={state.state} className="state-item">
                  <span className="state-name">{state.state}</span>
                  <div className="state-bar-container">
                    <div className="state-bar">
                      <div className="bar-yes" style={{ width: `${stateYes}%` }}></div>
                    </div>
                    <span className="state-percent">{stateYes}% Yes</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button 
            className="btn btn-primary btn-full"
            onClick={() => navigate(`/comments/${id}`)}
          >
            💬 View Comments
          </button>
          <button 
            className="btn btn-secondary btn-full"
            onClick={() => navigate('/home')}
          >
            🏠 Back to Feed
          </button>
        </div>
      </main>
    </div>
  );
};

export default ResultsScreen;
