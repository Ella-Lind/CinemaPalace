export type Movie = {
    id: number;
    title: string;
    year: number;
    releaseDate: string;
    genres: string[];
    description: string;
    rating: number;
    votes: number;
    runtime: number;
    director: string;
    cast: string[];
    language: string;
    country: string;
    posterUrl: string;
    trailerUrl: string;
}