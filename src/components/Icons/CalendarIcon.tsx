import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
}

export const CalendarIcon: React.FC<IconProps> = ({ 
  size = 17, 
  color = 'currentColor' 
}) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 17 17" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect 
      x="2" 
      y="3.5" 
      width="13" 
      height="11.5" 
      rx="1" 
      stroke={color} 
      strokeWidth="1.5" 
      fill="none"
    />
    <line 
      x1="2" 
      y1="6.5" 
      x2="15" 
      y2="6.5" 
      stroke={color} 
      strokeWidth="1.5"
    />
    <line 
      x1="5.5" 
      y1="2" 
      x2="5.5" 
      y2="5" 
      stroke={color} 
      strokeWidth="1.5" 
      strokeLinecap="round"
    />
    <line 
      x1="11.5" 
      y1="2" 
      x2="11.5" 
      y2="5" 
      stroke={color} 
      strokeWidth="1.5" 
      strokeLinecap="round"
    />
  </svg>
);

export default CalendarIcon;

