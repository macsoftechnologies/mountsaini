import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  className?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading...',
  className = ''
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className}`}>
      <Loader2 className="w-10 h-10 text-church-gold animate-spin mb-3" />
      <p className="text-sm font-medium text-church-text-muted tracking-wide">{message}</p>
    </div>
  );
};
