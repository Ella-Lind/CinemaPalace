import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import MovieBigCard from "@/components/ui/movie-big-card";
import BookTickets from "@/components/features/book-tickets";
import Movie from "@/types";
import { getMovie, } from "@/lib/api";

export default async function MoviePage() {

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

const movie = {
    id: 1,
    title: 'The Shawshank Redemption',
    year: 1994,
    releaseDate: '1994-09-23',
    genres: [ 'Drama', 'Crime' ],
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    rating: 9.3,
    votes: 2800000,
    runtime: 142,
    director: 'Frank Darabont',
    cast: [ 'Tim Robbins', 'Morgan Freeman', 'Bob Gunton' ],
    language: 'English',
    country: 'USA',
    posterUrl: 'https://youtu.be/PLl99DlL6b4?si=doMTDc2SSqdXTEXK',
    trailerUrl: 'https://www.youtube.com/results?search_query=The+Shawshank+Redemption+trailer'
}