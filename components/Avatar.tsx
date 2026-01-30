import React from 'react';
import { User } from '../types';

interface AvatarProps {
  user?: User;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({ user, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base',
  };

  if (!user) {
    return (
      <div className={`${sizeClasses[size]} rounded-full bg-gray-200 flex items-center justify-center text-gray-400 ${className}`}>
        ?
      </div>
    );
  }

  return (
    <img
      src={user.avatar}
      alt={user.name}
      className={`${sizeClasses[size]} rounded-full object-cover border-2 border-white shadow-sm ${className}`}
      title={user.name}
    />
  );
};

export default Avatar;