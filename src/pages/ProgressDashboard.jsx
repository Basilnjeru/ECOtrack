// src/pages/ProgressDashboard.jsx
import React from 'react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import StatisticCard from '../components/StatisticCard';
import { sustainabilityStats, sustainabilityTrends, categoryBreakdown } from '../data/mockData';

const chartColors = ['#2e7d32', '#60ad5e', '#81c784', '#a5d6a7', '#c8e6c9'];

/**
 * Progress Dashboard Page
 * Displays sample sustainability statistics using static mock data
 */
function ProgressDashboard() {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#1b5e20' }}>
          <i className="fas fa-chart-simple"></i> Your Sustainability Impact
        </h2>
        <p style={{ color: '#757575' }}>
          Track your responsible consumption journey with real trend charts from mock data.
        </p>
      </div>

      <div className="stats-grid">
        {sustainabilityStats.map((stat, index) => (
          <StatisticCard key={index} stat={stat} />
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3 className="chart-title">Carbon Saved Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={sustainabilityTrends} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="carbonGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2e7d32" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#2e7d32" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
              <XAxis dataKey="month" />
              <YAxis unit="t" />
              <Tooltip />
              <Area type="monotone" dataKey="carbonSaved" stroke="#2e7d32" fill="url(#carbonGradient)" name="Carbon (t)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Products Recycled & Waste Reduced</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={sustainabilityTrends} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="productsRecycled" name="Products Recycled" fill="#60ad5e" />
              <Bar dataKey="wasteReduced" name="Waste Reduced" fill="#81c784" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Product Category Breakdown</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={categoryBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {categoryBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-summary">
        <p>
          ECOtrack now shows real data-driven charts from mock trends. These charts illustrate progress over time and the distribution of sustainable product categories.
        </p>
      </div>
    </div>
  );
}

export default ProgressDashboard;
