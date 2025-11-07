import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
}

export const ExcelIcon: React.FC<IconProps> = ({ 
  size = 20, 
  color = 'currentColor' 
}) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 20 20" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Excel 파일 아이콘 */}
    <path
      d="M12 2H5C4.46957 2 3.96086 2.21071 3.58579 2.58579C3.21071 2.96086 3 3.46957 3 4V16C3 16.5304 3.21071 17.0391 3.58579 17.4142C3.96086 17.7893 4.46957 18 5 18H15C15.5304 18 16.0391 17.7893 16.4142 17.4142C16.7893 17.0391 17 16.5304 17 16V7L12 2Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M12 2V7H17"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* X 표시 */}
    <path
      d="M7 11L10 14M10 11L7 14"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* 상단 화살표 */}
    <path
      d="M13.5 8.5L15 7L16.5 8.5"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export default ExcelIcon;

