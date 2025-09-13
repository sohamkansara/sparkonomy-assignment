import React from 'react';
import { FiCpu } from 'react-icons/fi'; // A sample icon
import './ListItem.css';

function ListItem({ title, time, value, status }) {
  // The status will be 'green', 'orange', etc. to set a CSS class
  const statusClassName = `status-dot ${status}`;

  return (
    <div className="list-item">
      <div className="list-item-icon">
        <FiCpu />
      </div>
      <div className="list-item-details">
        <p className="item-title">{title}</p>
        <p className="item-time">{time}</p>
      </div>
      <div className="list-item-value">
        <p>{value}</p>
        <div className={statusClassName}></div>
      </div>
    </div>
  );
}

export default ListItem;
