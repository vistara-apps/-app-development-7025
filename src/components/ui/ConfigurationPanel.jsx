import React from 'react';
import { clsx } from 'clsx';

const ConfigurationPanel = ({ 
  children, 
  variant = 'branding', 
  className,
  title,
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200 shadow-card p-6';
  
  const variants = {
    branding: 'space-y-6',
    features: 'space-y-4',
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
        <h2 className="text-h2 text-text-primary mb-6">{title}</h2>
      )}
      {children}
    </div>
  );
};

export default ConfigurationPanel;