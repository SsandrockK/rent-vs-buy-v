/**
 * Card Component
 *
 * Container for content sections
 */

import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function Card({ children, className = '', noPadding = false }: CardProps) {
  const padding = noPadding ? '' : 'p-8';

  return (
    <div className={`bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 ${padding} ${className}`}>
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className = '' }: CardHeaderProps) {
  return (
    <h2 className={`text-2xl font-bold text-gray-900 mb-4 ${className}`}>
      {children}
    </h2>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className = '' }: CardContentProps) {
  return <div className={className}>{children}</div>;
}
