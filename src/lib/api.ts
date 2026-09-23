import { Movie } from "@/types";
import { MovieQuery } from "@/types";
import { MovieListResponse } from "@/types";

export async function getMovieList(movieQuery: Partial<MovieQuery> = {}) {
    const params = new URLSearchParams();

    if (movieQuery.search) params.append("search", movieQuery.search);
    if (movieQuery.genre) params.append("genre", movieQuery.genre);
    if (movieQuery.sort) params.append("sort", movieQuery.sort);
    if (movieQuery.order) params.append("order", movieQuery.order);
    if (movieQuery.page) params.append("page", movieQuery.page);
    if (movieQuery.limit) params.append("limit", movieQuery.limit);

    const response: MovieListResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies?${params}`);
    const result = await response.json();

    return result;
}

export async function getMovie(id: number) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies/${id}`);
    const result: Movie = await response.json();

    return result;
}

export async function getGenres() {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/genres`);
    const result = await response.json();

    return result;
}

