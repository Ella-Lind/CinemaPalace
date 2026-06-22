import Link from "next/link";
import Header from "@/components/layout/header";
import MovieBigCard from "@/components/ui/movie-big-card";
import { getMovie } from "@/lib/api";

export default async function Home() {
    const movie = await getMovie(1);

    return  (
        <main style={{  display: "flex", flexDirection: "column", alignItems: "center", }}>
            <Header/>
            <MovieBigCard movie={movie}/>
        </main>
    );
}
