import React from 'react';
import { IMAGE_URL } from '../../const';
import FavoriteButton from '../ui/FavoriteButton';
import type { Movie } from '../../types/movie';

interface MovieCardProps {
  movie: Movie;
  onClick?: () => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  return (
    <div
      className="relative group cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 movie-card"
      onClick={onClick}
    >
      <div className="relative">
        <img
          src={`${IMAGE_URL}${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-2 right-2">
          <FavoriteButton movieId={movie.id} size="sm" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div className="text-white">
            <h3 className="font-bold text-lg line-clamp-1">{movie.title}</h3>
            <div className="flex items-center mt-1">
              <span className="text-yellow-400 mr-1">★</span>
              <span>{movie.vote_average?.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;