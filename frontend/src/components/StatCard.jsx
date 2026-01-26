import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const StatCard = ({ title, value, trend, trendColor, suffix, children }) => {
  return (
    <div className="card">
      <div className="card-title">{title}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
        <div className="card-value" style={{ color: trendColor === 'red' ? '#FF6B6B' : 'inherit' }}>
          {value}{suffix}
        </div>
        {trend && (
          <div className="card-trend" style={{ background: trendColor === 'red' ? '#FFEBEE' : '#E8F5E9', padding: 5, borderRadius: '50%' }}>
            <ArrowUpRight size={16} color={trendColor === 'red' ? '#FF6B6B' : '#4CAF50'} />
          </div>
        )}
      </div>
      {children}
    </div>
  );
};

export default StatCard;
