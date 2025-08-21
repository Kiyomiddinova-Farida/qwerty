import { useQuery } from "@tanstack/react-query"
import { api } from "../../../shared/api"

export const movieDetailKey = "movieDetailKey"

export const useMovieById = (id: string) => useQuery({
    queryKey: [movieDetailKey, id],
    queryFn: () => api.get(`movie/${id}`).then(res => res.data)
})

export const useMovieItems = (id: string, path: string) => useQuery({
    queryKey: [movieDetailKey, id, path],
    queryFn: () => api.get(`movie/${id}/${path}`).then(res => res.data)
})

export const useMovieDetail = () => ({
    getMovieById: useMovieById,
    getMovieItems: useMovieItems
})