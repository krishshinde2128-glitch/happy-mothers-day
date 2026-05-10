import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface PolaroidProps {
  size?: 'sm' | 'md' | 'lg';
  label: string;
  rotation?: number;
  className?: string;
  labelClassName?: string;
  labelStyle?: React.CSSProperties;
  imgSrc?: string;
  children?: React.ReactNode;
}

export const Polaroid: React.FC<PolaroidProps> = ({ 
  size = 'md', 
  label, 
  rotation = 0, 
  className,
  labelClassName,
  labelStyle,
  imgSrc,
  children 
}) => {
  const sizeClasses = {
    sm: 'w-[170px] h-[190px]',
    md: 'w-[240px] h-[260px]',
    lg: 'w-[320px] h-[340px]',
  };

  const imageSizeClasses = {
    sm: 'w-[150px] h-[150px]',
    md: 'w-[220px] h-[200px]',
    lg: 'w-[300px] h-[250px]',
  };

  return (
    <motion.div
      initial={{ rotate: rotation }}
      whileHover={{ 
        rotate: 0, 
        scale: 1.04,
        boxShadow: '0 15px 30px rgba(0,0,0,0.3)',
      }}
      className={cn(
        "bg-white p-2 pb-7 shadow-[3px_3px_12px_rgba(0,0,0,0.25),2px_2px_0px_rgba(0,0,0,0.1)] relative",
        sizeClasses[size],
        className
      )}
    >
      <div 
        className={cn(
          "bg-gradient-to-br from-[#F5DEB3] via-[#D2B48C] to-[#8B4513] border-none rounded-[1px] relative overflow-hidden flex items-center justify-center",
          imageSizeClasses[size]
        )}
      >
        {imgSrc ? (
          <img 
            src={imgSrc} 
            alt={label}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : children}
      </div>
      <p 
        className={cn("mt-1 text-[0.65rem] text-[#5C3D1E] text-center font-sans tracking-widest uppercase truncate", labelClassName)}
        style={labelStyle}
      >
        {label}
      </p>
    </motion.div>
  );
};
