import { useQuery } from "@tanstack/react-query"
import { api } from "../../../shared/api"

export const movieKey = "movieKey"

export const useMovies = (category: string = 'popular') => {
    let endpoint = "discover/movie";
    
    switch(category) {
        case 'popular':
            endpoint = "movie/popular";
            break;
        case 'top_rated':
            endpoint = "movie/top_rated";
            break;
        case 'trending':
            endpoint = "trending/movie/week";
            break;
        case 'now_playing':
        case 'latest':
            endpoint = "movie/now_playing";
            break;
        default:
            endpoint = "discover/movie";
    }
    
    return useQuery({
        queryKey: [movieKey, category],
        queryFn: () => api.get(endpoint).then(res => res.data)
    })
}

export const useMovieById = (id: string) => useQuery({
    queryKey: [movieKey, id],
    queryFn: () => api.get(`movie/${id}`).then(res => res.data)
})

export const useMovie = () => ({
    getMovies: useMovies,
    getMovieById: useMovieById
})