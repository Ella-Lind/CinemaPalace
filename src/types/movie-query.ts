export type MovieQuery = {
    search: string | null;
    genre: string | null;
    sort: string | null;
    order: string | null;
    page: number | null;
    limit: number | null;
}