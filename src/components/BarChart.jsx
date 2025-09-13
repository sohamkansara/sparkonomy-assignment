import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './BarChart.css';

// Sample data for our chart
const data = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 700 },
  { name: 'Sat', value: 900 },
  { name: 'Sun', value: 500 },
];

const CustomBarChart = () => {
  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 5 }}>
          <XAxis dataKey="name" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip cursor={{fill: '#f0f2f5'}} contentStyle={{ borderRadius: '8px', border: 'none' }} />
          <Bar dataKey="value" radius={[10, 10, 10, 10]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 3 ? '#5D3EBC' : '#E0D8F5'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomBarChart;
