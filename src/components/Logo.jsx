import React from 'react';

const Logo = ({ size = 24, color = 'currentColor', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ display: 'block' }}
  >
    {/* Base spiral */}
    <path
      d="M3 10C3 10 11 16 16 16C19.3137 16 22 13.3137 22 10C22 6.68629 19.3137 4 16 4C14.3431 4 13 5.34315 13 7C13 8.65685 14.3431 10 16 10C17.6569 10 19 8.65685 19 7C19 4.79086 17.2091 3 15 3H6L3 10Z"
      fill={color}
    />
    <path
      d="M3 13C3 13 11 18 16 18C19.3137 18 22 15.3137 22 12"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M4.5 16C4.5 16 10 20 15 20C17 20 18.5 19 19.5 18"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export default Logo;
