import { Movie } from "@/types";

export async function GET(id: number) {
    const response = await fetch(`${process.env.API_URL}/movies/${id}`);
    const result: Movie = await response.json();

    return Response;
}