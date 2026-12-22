"use client";

import React from 'react';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'small';
type TypographyWeight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  className?: string;
  as?: React.ElementType;
}

const variantStyles: Record<TypographyVariant, string> = {
  h1: 'text-3xl font-display',
  h2: 'text-2xl font-display',
  h3: 'text-xl font-display',
  h4: 'text-lg font-display',
  h5: 'text-base font-display',
  h6: 'text-sm font-display',
  p: 'text-base font-sans',
  span: 'text-base font-sans',
  small: 'text-sm font-sans',
};

const weightStyles: Record<TypographyWeight, string> = {
  light: 'font-light',
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
  black: 'font-black',
};

export const Typography: React.FC<TypographyProps> = ({
  variant = 'p',
  weight = 'normal',
  className = '',
  as,
  children,
  ...props
}) => {
  const Component = as || variant;
  const combinedClassName = `${variantStyles[variant]} ${weightStyles[weight]} ${className}`.trim();

  return (
    <Component className={combinedClassName} {...props}>
      {children}
    </Component>
  );
};
