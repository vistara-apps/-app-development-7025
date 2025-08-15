import React from 'react';
import { clsx } from 'clsx';

const DataDisplayCard = ({ 
  children, 
  variant = 'default', 
  className,
  title,
  subtitle,
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200 shadow-card';
  
  const variants = {
    default: 'p-6',
    leaderboard: 'p-4',
  };

  return (
    <div
      className={clsx(
        baseClasses,
        variants[variant],
        className
      )}
      {...props}
    >
      {title && (
        <div className="mb-4">
          <h3 className="text-h2 text-text-primary">{title}</h3>
          {subtitle && (
            <p className="text-text-secondary text-sm mt-1">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

export default DataDisplayCard;