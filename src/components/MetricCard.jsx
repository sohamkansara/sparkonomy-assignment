import React from 'react';
import './MetricCard.css';

function MetricCard({ icon, title, value }) {
  return (
    <div className="metric-card">
      <div className="card-icon">{icon}</div>
      <div className="card-info">
        <p className="card-title">{title}</p>
        <p className="card-value">{value}</p>
      </div>
    </div>
  );
}

export default MetricCard;
