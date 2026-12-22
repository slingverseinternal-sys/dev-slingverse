"use client";

import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`flex w-full rounded-md border bg-transparent px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50
          ${error 
            ? 'border-danger-500 focus:ring-danger-500' 
            : 'border-neutral-300 dark:border-neutral-700 focus:border-accent focus:ring-accent-blue/20'
          }
          ${className}`}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';
