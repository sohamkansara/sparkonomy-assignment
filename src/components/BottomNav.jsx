import React from 'react';
import { FiHome, FiPieChart, FiPlusSquare, FiMessageCircle, FiUser } from 'react-icons/fi';
import './BottomNav.css';

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <div className="nav-item active">
        <FiHome />
      </div>
      <div className="nav-item">
        <FiPieChart />
      </div>
      <div className="nav-item">
        <FiPlusSquare />
      </div>
      <div className="nav-item">
        <FiMessageCircle />
      </div>
      <div className="nav-item">
        <FiUser />
      </div>
    </nav>
  );
}

export default BottomNav;
