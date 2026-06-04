// src/components/StatisticCard.jsx
import React from 'react';

function StatisticCard({ stat }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">
        <i className={stat.icon}></i>
      </div>
      <div className="stat-body">
        <h4>{stat.value}</h4>
        <p>{stat.label}</p>
      </div>
    </div>
  );
}

export default StatisticCard;
