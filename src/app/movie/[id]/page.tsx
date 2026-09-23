import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import MovieBigCard from "@/components/ui/movie-big-card";
import BookTickets from "@/components/features/book-tickets";
import Movie from "@/types";
import { getMovie, } from "@/lib/api";

interface PageProps {
    params: {
        id: string;
    };
}

export default async function MoviePage({ params }: PageProps) {
    const resolvedParams = await params;
    const id = resolvedParams.id;
    const movie = await getMovie(id)

    return (
        <main style={{  display: "flex", flexDirection: "column", alignItems: "center", gap: "4vw",}}>
            <div style={{  display: "flex", flexDirection: "column", alignItems: "center"}}>
            <Header/>
                <MovieBigCard movie={movie} onHomePage={false}/>
            </div>
            <img src="/book-tickets.svg"/>
            <BookTickets/>
            <Footer/>

        </main>
    );
}