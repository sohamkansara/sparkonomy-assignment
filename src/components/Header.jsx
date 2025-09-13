import React from 'react';
import { FiSearch, FiBell } from 'react-icons/fi'; // <-- New import
import './Header.css';

function Header() {
  return (
    <header className="header-container">
      <h1>Dashboard</h1>
      <div className="header-icons"> {/* <-- Add className */}
        <FiSearch /> {/* <-- Add icon */}
        <FiBell />   {/* <-- Add icon */}
      </div>
    </header>
  );
}

export default Header;
