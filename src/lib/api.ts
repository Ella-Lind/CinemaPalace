import { Movie } from "@/types";
import { MovieQuery } from "@/types";
import { MovieListResponse } from "@/types";

export async function getMovieList(movieQuery: MovieQuery) {
    const { searchParams } = new URL(movieQuery.url);

    const search = searchParams.get("search");
    const genre = searchParams.get("genre");
    const sort = searchParams.get("sort");
    const order = searchParams.get("order");
    const page = searchParams.get("page");
    const limit = searchParams.get("limit");

    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (genre) params.append("genre", genre);
    if (sort) params.append("sort", sort);
    if (order) params.append("order", order);
    if (page) params.append("page", page);
    if (limit) params.append("limit", limit);

    const response: MovieListResponse = await fetch(`${process.env.API_URL}/movies/${params}`);
    const result = await response.json();

    return result;
}

export async function getMovie(id: number) {
    const response = await fetch(`${process.env.API_URL}/movies/${id}`);
    const result: Movie = await response.json();

    return result;
}

export async function getGenres() {
    const response = await fetch(`${process.env.API_URL}/genres`);
    const result = await response.json();

    return result;
}

