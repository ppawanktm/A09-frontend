'use client'
import React, { useState } from 'react';

export default function InteractiveCard({ children }: { children: React.ReactNode }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`w-[320px] rounded-lg transition-all duration-300 overflow-hidden
        ${isHovered ? 'shadow-2xl bg-neutral-200' : 'shadow-lg bg-white'}
      `}
      onMouseOver={() => setIsHovered(true)}
      onMouseOut={() => setIsHovered(false)}
    >
      {children}
    </div>
  );
}