import { memo } from 'react';
import { useMovies } from './services/useMovie';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../../shared/components/movie-view/MovieCard';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../../shared/types/movie';

const Movie = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || 'popular';
  const { data, isLoading, error } = useMovies(category);
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex justify-center items-center h-64 ">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center text-red-500">
          Error loading movies. Please try again later.
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6 text-black dark:text-white">
        {category === 'popular' && 'Popular Movies'}
        {category === 'top_rated' && 'Top Rated Movies'}
        {category === 'trending' && 'Trending Movies'}
      </h1>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {data?.results?.map((movie: Movie) => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onClick={() => navigate(`/movie/${movie.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default memo(Movie);