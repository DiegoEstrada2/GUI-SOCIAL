
import React from 'react';
import { IconProps } from './Icon';

const ClipsIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m2 12 3 3 3-3" />
    <path d="M5 15V3" />
    <path d="M22 12h-4" />
    <path d="M20 15h-4" />
    <path d="M16 12h-4" />
    <path d="M12 15h-4" />
    <path d="M12 9h8" />
    <path d="m18 6 4 4" />
  </svg>
);

export default ClipsIcon;
