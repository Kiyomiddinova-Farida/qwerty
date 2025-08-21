import React from 'react';
import { useFavorites } from '../../../shared/hooks/useFavorites';
import { Heart } from 'lucide-react';

interface FavoriteButtonProps {
  movieId: number;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ 
  movieId, 
  size = 'md', 
  showText = false 
}) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(movieId);
  
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  };
  
  const textSize = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFavorite(movieId);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={() => toggleFavorite(movieId)}
        onKeyDown={handleKeyDown}
        className={`flex items-center justify-center rounded-full ${
          isFav 
            ? 'text-red-500 hover:text-red-600' 
            : 'text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400'
        } transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500`}
        aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
        role="switch"
        aria-checked={isFav}
      >
        <Heart 
          className={sizeClasses[size]} 
          fill={isFav ? "currentColor" : "none"} 
          strokeWidth={isFav ? 0 : 1.5}
        />
      </button>
      {showText && (
        <span className={`mt-1 ${textSize[size]} text-gray-600 dark:text-gray-400`}>
          {isFav ? "Added" : "Add"}
        </span>
      )}
    </div>
  );
};

export default FavoriteButton;