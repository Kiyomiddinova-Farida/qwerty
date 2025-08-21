import { memo } from 'react';
import { useParams } from 'react-router-dom';
import { useMovieById, useMovieItems } from './services/useMovieDetail';
import { IMAGE_URL } from '../../shared/const';
import FavoriteButton from '../../shared/components/ui/FavoriteButton';
import { Star, Calendar } from 'lucide-react';
import type { MovieDetail, CastMember, Genre, CrewMember, Image } from '../../shared/types/movie';
import { useNavigate } from 'react-router-dom';

const MovieDetail = () => {
  const { id } = useParams()
  const { data, isLoading } = useMovieById(id || "")
  const { data: imagesData } = useMovieItems(id || "", "images")
  const { data: similarData } = useMovieItems(id || "", "similar")
  const { data: creditsData } = useMovieItems(id || "", "credits")
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className='container mx-auto py-8'>
        <div className='w-full h-96 bg-gray-300 dark:bg-gray-700 animate-pulse rounded-xl'></div>
        <div className='my-6 grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div className='md:col-span-2'>
            <div className='h-10 bg-gray-300 dark:bg-gray-700 animate-pulse rounded w-3/4 mb-4'></div>
            <div className='h-6 bg-gray-300 dark:bg-gray-700 animate-pulse rounded w-1/2 mb-6'></div>
            <div className='space-y-2'>
              <div className='h-4 bg-gray-300 dark:bg-gray-700 animate-pulse rounded'></div>
              <div className='h-4 bg-gray-300 dark:bg-gray-700 animate-pulse rounded w-5/6'></div>
              <div className='h-4 bg-gray-300 dark:bg-gray-700 animate-pulse rounded w-4/6'></div>
            </div>
          </div>
          <div>
            <div className='h-80 bg-gray-300 dark:bg-gray-700 animate-pulse rounded-xl'></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="relative rounded-xl overflow-hidden mb-8 bg-black">
        {data?.backdrop_path ? (
          <img
            src={`${IMAGE_URL}${data.backdrop_path}`}
            alt={data.title}
            className="w-full h-[28rem] md:h-96 object-cover"
          />
        ) : (
          <div className="w-full h-96 bg-gray-800 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-4" />
              <p>No backdrop image available</p>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 p-8">
          <h1 className="text-4xl font-bold text-white">{data?.title}</h1>
          <div className="flex flex-wrap items-center mt-2 gap-4">
            <div className="flex items-center text-yellow-400">
              <Star className="w-5 h-5 mr-1" />
              <span>{data?.vote_average?.toFixed(1)}</span>
            </div>
            <div className="flex items-center text-white">
              <Calendar className="w-5 h-5 mr-1" />
              <span>{data?.release_date?.split('-')[0]}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="flex flex-wrap items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Overview</h2>
            <FavoriteButton movieId={data?.id} size="md" showText />
          </div>

          <p className="text-gray-700 dark:text-gray-300 mb-8">
            {data?.overview || 'No overview available.'}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Release Date</h3>
              <p className="text-gray-700 dark:text-gray-300">{data?.release_date || 'N/A'}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Runtime</h3>
              <p className="text-gray-700 dark:text-gray-300">
                {data?.runtime ? `${data.runtime} minutes` : 'N/A'}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Budget</h3>
              <p className="text-gray-700 dark:text-gray-300">
                {data?.budget ? `$${data.budget.toLocaleString()}` : 'N/A'}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Revenue</h3>
              <p className="text-gray-700 dark:text-gray-300">
                {data?.revenue ? `$${data.revenue.toLocaleString()}` : 'N/A'}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Genres</h3>
            <div className="flex flex-wrap gap-2">
              {data?.genres?.map((genre: Genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Cast</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
              {creditsData?.cast?.slice(0, 6).map((actor: CastMember) => (
                <div key={actor.id} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-2 rounded-full overflow-hidden bg-black">
                    {actor.profile_path ? (
                      <img
                        src={`${IMAGE_URL}${actor.profile_path}`}
                        alt={actor.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                        <span className="text-gray-500 text-xs">No Image</span>
                      </div>
                    )}
                  </div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">{actor.name}</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{actor.character}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Poster</h3>
            {data?.poster_path ? (
              <div className="w-full rounded-lg shadow-lg bg-black">
                <img
                  src={`${IMAGE_URL}${data.poster_path}`}
                  alt={data.title}
                  className="w-full h-auto object-contain"
                />
              </div>
            ) : (
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center">
                <span className="text-gray-500">No poster</span>
              </div>
            )}
          </div>

          {creditsData?.crew?.find((person: CrewMember) => person.job === "Director") && (
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Director</h3>
              <p className="text-gray-700 dark:text-gray-300">
                {creditsData.crew.find((person: CrewMember) => person.job === "Director")?.name}
              </p>
            </div>
          )}
        </div>
      </div>

      {imagesData?.backdrops?.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Images</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {imagesData?.backdrops?.slice(0, 8).map((item: Image, index: number) => (
              <div key={index} className="w-full h-40 bg-black rounded-lg overflow-hidden">
                <img
                  loading='lazy'
                  src={`${IMAGE_URL}${item.file_path}`}
                  alt={`Backdrop ${index + 1}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {similarData?.results?.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Similar Movies</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {similarData?.results?.slice(0, 6).map((movie: MovieDetail) => (
              <div key={movie.id} className="cursor-pointer scale-hover" onClick={() => navigate(`/movie/${movie.id}`)}>
                <img
                  src={`${IMAGE_URL}${movie.poster_path}`}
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
      )}
    </div>
  );
};

export default memo(MovieDetail);