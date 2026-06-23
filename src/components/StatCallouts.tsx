import React from 'react';

interface Stat {
  value: string;
  label: string;
}

interface StatCalloutsProps {
  stats: Stat[];
}

export const StatCallouts: React.FC<StatCalloutsProps> = ({ stats }) => {
  return (
    <div className="stat-callouts">
      {stats.map((stat, index) => (
        <div key={index} className="stat-callouts__item js-fade">
          <span className="stat-callouts__value">{stat.value}</span>
          <p className="stat-callouts__label">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};
