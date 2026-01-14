
import React from 'react';
import { IconProps } from './Icon';

const AutomationsIcon: React.FC<IconProps> = ({ className }) => (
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
    <path d="M12 22v-2" />
    <path d="M12 16V2" />
    <path d="m15 5-3-3-3 3" />
    <path d="M12 2v2" />
    <path d="m19 9 3 3-3 3" />
    <path d="M22 12H10" />
    <path d="m5 15-3-3 3-3" />
    <path d="M2 12h8" />
  </svg>
);

export default AutomationsIcon;
