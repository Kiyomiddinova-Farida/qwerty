import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import { useNavigate } from 'react-router-dom';

import MovieCard from './MovieCard';
import type { Movie } from '../../types/movie';

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
  onShowAll?: () => void;
}

const MovieCarousel: React.FC<MovieCarouselProps> = ({ title, movies, onShowAll }) => {
  const navigate = useNavigate();

  return (
    <div className="movie-carousel mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
        {onShowAll && (
          <button
            onClick={onShowAll}
            className="text-red-600 hover:text-red-700 dark:text-red-500 dark:hover:text-red-400 font-medium"
          >
            Показать все
          </button>
        )}
      </div>

      <Swiper
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={16}
        slidesPerView="auto"
        navigation
        pagination={{ clickable: true }}
        a11y={{
          enabled: true,
          prevSlideMessage: 'Previous slide',
          nextSlideMessage: 'Next slide',
        }}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 10 },
          768: { slidesPerView: 3, spaceBetween: 15 },
          1024: { slidesPerView: 4, spaceBetween: 20 },
          1200: { slidesPerView: 5, spaceBetween: 25 },
        }}
        className="movie-swiper"
      >
        {movies.slice(0, 8).map((movie) => (
          <SwiperSlide key={movie.id} className="pb-8 w-48 md:w-56 lg:w-64">
            <MovieCard
              movie={movie}
              onClick={() => navigate(`/movie/${movie.id}`)}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MovieCarousel;