
import React from 'react';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, children, className = "", footer }) => (
  <div className={`bg-gray-800 border border-gray-700 rounded-xl shadow-lg overflow-hidden flex flex-col ${className}`}>
    {title && (
      <div className="px-6 py-4 border-b border-gray-700">
        <h3 className="text-lg font-semibold text-white tracking-tight">{title}</h3>
      </div>
    )}
    <div className="p-6 flex-grow">
      {children}
    </div>
    {footer && (
      <div className="px-6 py-4 bg-gray-900/50 border-t border-gray-700">
        {footer}
      </div>
    )}
  </div>
);
