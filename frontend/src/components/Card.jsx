import React from 'react';

export const Card = ({ the title, value, subtitle, icon, trend, trendUp }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className="p-3 bg-primary-50 text-primary-600 rounded-lg">
          {icon}
        </div>
      </div>
      
      {(subtitle || trend) && (
        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center text-sm">
          {trend && (
            <span className={`font-medium mr-2 flex items-center ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
              {trendUp ? '↑' : '↓'} {trend}
            </span>
          )}
          <span className="text-gray-500">{subtitle}</span>
        </div>
      )}
    </div>
  );
};
