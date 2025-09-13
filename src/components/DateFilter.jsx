import React from 'react';
import { FiCalendar } from 'react-icons/fi';
import './DateFilter.css';

function DateFilter() {
  return (
    <div className="date-filter-container">
      <FiCalendar />
      <span>11/09/2023 - 12/09/2023</span>
    </div>
  );
}

export default DateFilter;
