"use client";

import React from 'react';

interface CircularityHealthIndicatorProps {
  circularityPercent: number;
}

const CircularityHealthIndicator: React.FC<CircularityHealthIndicatorProps> = ({ circularityPercent }) => {
  const clampedPercent = Math.max(0, Math.min(100, circularityPercent));
  
  let colorClass = 'text-red-500';
  let trackColorClass = 'stroke-red-100';
  if (clampedPercent >= 80) {
    colorClass = 'text-green-500';
    trackColorClass = 'stroke-green-100';
  } else if (clampedPercent >= 50) {
    colorClass = 'text-yellow-500';
    trackColorClass = 'stroke-yellow-100';
  }

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedPercent / 100) * circumference;

  return (
    <div className={`relative flex flex-col items-center justify-center rounded-lg border bg-card p-6 shadow-sm h-full ${colorClass}`}>
      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
        <circle
          className={trackColorClass}
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
        />
        <circle
          className="transition-all duration-1000 ease-out"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-foreground">
          {Math.round(clampedPercent)}%
        </span>
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground">Circularity Score</p>
    </div>
  );
};

export default CircularityHealthIndicator;
