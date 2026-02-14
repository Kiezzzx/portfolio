import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const Badge = ({ children, className = "" }: BadgeProps) => {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-sky-50 text-sky-600 border border-sky-100 ${className}`}
    >
      {children}
    </span>
  );
};