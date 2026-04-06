import React from 'react';
import { cn } from '../lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

export function Logo({ className, size = 'md', color = 'currentColor' }: LogoProps) {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  return (
    <div className={cn("relative flex items-center justify-center", sizes[size], className)}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Background Hexagon/Structure */}
        <path
          d="M50 5L93.3 30V70L50 95L6.7 70V30L50 5Z"
          stroke={color}
          strokeWidth="2"
          strokeOpacity="0.2"
          className="animate-pulse"
        />
        
        {/* Stylized Sigma (Σ) */}
        <path
          d="M30 25H70L45 50L70 75H30"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="drop-shadow-lg"
        />
        
        {/* Decorative Nodes - Representing Governance Points */}
        <circle cx="30" cy="25" r="4" fill={color} />
        <circle cx="70" cy="25" r="4" fill={color} />
        <circle cx="45" cy="50" r="4" fill={color} />
        <circle cx="70" cy="75" r="4" fill={color} />
        <circle cx="30" cy="75" r="4" fill={color} />
        
        {/* Connection lines representing integration */}
        <path
          d="M50 5V25M50 95V75M6.7 30H30M93.3 30H70M6.7 70H30M93.3 70H70"
          stroke={color}
          strokeWidth="1"
          strokeOpacity="0.3"
        />
      </svg>
    </div>
  );
}
