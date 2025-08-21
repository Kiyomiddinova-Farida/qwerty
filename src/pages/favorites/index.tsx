import React from 'react';
import { useFavorites } from '../../shared/hooks/useFavorites';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../shared/api';
import MovieCard from '../../shared/components/movie-view/MovieCard';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../../shared/types/movie';

const FavoritesPage: React.FC = () => {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  const { data: favoriteMovies, isLoading, error } = useQuery({
    queryKey: ['favoriteMovies', favorites],
    queryFn: async () => {
      if (favorites.length === 0) return [];
      
      const moviePromises = favorites.map(id => 
        api.get(`movie/${id}`).then(res => res.data)
      );
      
      return Promise.all(moviePromises);
    },
    enabled: favorites.length > 0
  });

  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center text-red-500">
          Error loading favorite movies. Please try again.
        </div>
      </div>
    );
  }

  if (!favoriteMovies || favoriteMovies.length === 0) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center py-16">
          <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold mb-2">No Favorites Yet</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start adding movies to your favorites list!
          </p>
          <button 
            onClick={() => navigate('/movie')}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full transition duration-300"
          >
            Browse Movies
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Favorites</h1>
        <span className="text-gray-600 dark:text-gray-400">
          {favoriteMovies.length} {favoriteMovies.length === 1 ? 'movie' : 'movies'}
        </span>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {favoriteMovies.map((movie: Movie) => (
          <MovieCard key={movie.id} movie={movie} onClick={() => navigate(`/movie/${movie.id}`)} />
        ))}
      </div>
    </div>
  );
};

export default FavoritesPage;