import { memo } from 'react';
import { useMovies } from '../../pages/movie/services/useMovie';
import MovieCarousel from '../../shared/components/movie-view/MovieCarousel';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../../shared/types/movie';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import { IMAGE_URL } from '../../shared/const';

const Home = () => {
  const { data: latestMovies, isLoading: latestLoading } = useMovies('now_playing');
  const { data: popularMovies, isLoading: popularLoading } = useMovies('popular');
  const { data: topRatedMovies, isLoading: topRatedLoading } = useMovies('top_rated');
  const { data: trendingMovies, isLoading: trendingLoading } = useMovies('trending');
  
  const navigate = useNavigate();

  const showAllPopular = () => {
    navigate('/movie?category=popular');
  };

  const showAllTopRated = () => {
    navigate('/movie?category=top_rated');
  };

  const showAllTrending = () => {
    navigate('/movie?category=trending');
  };

  if (latestLoading || popularLoading || topRatedLoading || trendingLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className='dark:bg-gray-800'>
    <div className="container mx-auto py-8 fade-in">
      <div className="relative mb-12 rounded-xl overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination, A11y]}
          spaceBetween={16}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          className="movie-swiper"
        >
          {latestMovies?.results?.slice(0, 8).map((movie: Movie) => (
            <SwiperSlide key={movie.id}>
              <div className="relative h-96 w-full cursor-pointer bg-black" onClick={() => navigate(`/movie/${movie.id}`)}>
                {movie.backdrop_path ? (
                  <img
                    src={`${IMAGE_URL}${movie.backdrop_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-4" />
                      <p>No backdrop image available</p>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white">{movie.title}</h2>
                  <p className="text-gray-200 max-w-2xl line-clamp-2">{movie.overview}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="fade-in">
        <MovieCarousel
          title="Popular Movies"
          movies={popularMovies?.results || []}
          onShowAll={showAllPopular}
        />
      </div>
      
      <div className="fade-in">
        <MovieCarousel
          title="Top Rated Movies"
          movies={topRatedMovies?.results || []}
          onShowAll={showAllTopRated}
        />
      </div>
      
      <div className="fade-in">
        <MovieCarousel
          title="Trending Now"
          movies={trendingMovies?.results || []}
          onShowAll={showAllTrending}
        />
      </div>

      <div className="mb-8 fade-in">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Популярные фильмы</h2>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popularMovies?.results?.slice(0, 48).map((movie: Movie) => (
            <div key={movie.id} className="cursor-pointer scale-hover" onClick={() => navigate(`/movie/${movie.id}`)}>
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-auto rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
                loading="lazy"
              />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white line-clamp-1">
                {movie.title}
              </h3>
              <div className="flex items-center mt-1">
                <span className="text-yellow-400 mr-1">★</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {movie.vote_average?.toFixed(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
};

export default memo(Home);