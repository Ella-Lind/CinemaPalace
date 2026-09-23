import {Movie} from "./movie";

export type MovieListResponse = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    results: array<Movie>
}