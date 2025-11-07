import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
}

export const SearchIcon: React.FC<IconProps> = ({ 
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
    <g>
      <circle 
        cx="7.31" 
        cy="7.31" 
        r="5.81" 
        stroke={color} 
        strokeWidth="1.5" 
        fill="none"
      />
      <line 
        x1="11.71" 
        y1="11.71" 
        x2="15.59" 
        y2="15.59" 
        stroke={color} 
        strokeWidth="1.5" 
        strokeLinecap="round"
      />
    </g>
  </svg>
);

export default SearchIcon;

