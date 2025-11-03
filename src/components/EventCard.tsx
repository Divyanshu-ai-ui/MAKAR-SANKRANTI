import { ReactNode } from 'react';

interface EventCardProps {
  children: ReactNode;
  className?: string;
}

export function EventCard({ children, className = '' }: EventCardProps) {
  return (
    <div className={`bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-10 mb-8 border border-white/20 transition-all duration-300 hover:shadow-3xl ${className}`}>
      {children}
    </div>
  );
}
