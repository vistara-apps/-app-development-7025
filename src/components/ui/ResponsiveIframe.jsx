import React from 'react';
import { clsx } from 'clsx';

const ResponsiveIframe = ({ 
  src, 
  variant = 'embeddable', 
  className,
  title = "Embedded Content",
  ...props 
}) => {
  const baseClasses = 'w-full border border-gray-200 rounded-lg';
  
  const variants = {
    embeddable: 'h-96 lg:h-[500px]',
  };

  return (
    <div className={clsx('relative overflow-hidden', className)}>
      <iframe
        src={src}
        title={title}
        className={clsx(baseClasses, variants[variant])}
        allowFullScreen
        {...props}
      />
    </div>
  );
};

export default ResponsiveIframe;