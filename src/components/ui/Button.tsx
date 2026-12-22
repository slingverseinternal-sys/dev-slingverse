"use client";

import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  as?: React.ElementType;
  href?: string;
  target?: string;
  rel?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500/50 active:bg-primary-800 border border-primary-700/20 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200',
  secondary: 'bg-primary-50 text-primary-700 hover:bg-primary-100 focus:ring-primary-200/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200',
  ghost: 'bg-transparent text-slate-100 hover:bg-primary-50 hover:text-primary-700 focus:ring-primary-100/50 transition-all duration-200',
  outline: 'bg-transparent border border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white focus:ring-primary-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200',
  destructive: 'bg-danger-500 text-white hover:bg-danger-600 focus:ring-danger-500/50 active:bg-danger-700 transition-all duration-200',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-md',
  md: 'px-4 py-2 text-base rounded-md',
  lg: 'px-6 py-3 text-lg rounded-lg',
};

export const Button = React.forwardRef<HTMLElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', isLoading = false, className = '', disabled, children, as, href, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
    const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim();
    
    const Component = as || (href ? 'a' : 'button');

    return (
      <Component
        ref={ref as any}
        disabled={disabled || isLoading}
        className={combinedClassName}
        href={href}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {children}
      </Component>
    );
  }
);
Button.displayName = 'Button';
