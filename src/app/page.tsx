'use client'
import Link from "next/link";
import { useState, useEffect } from 'react';
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import MovieBigCard from "@/components/ui/movie-big-card";
import MovieStrip from "@/components/features/movie-strip";
import MovieFilters from "@/components/features/movie-filters";
import MovieGrid from "@/components/features/movie-grid";
import MovieQuery from "@/types";
import Movie from "@/types";
import MovieListResponse from "@types";
import { getMovie, getMovieList, getGenres } from "@/lib/api";

export default function Home() {
    const [isLoading, setIsLoading] = useState(true);
    const [movie, setMovie] = useState({});
    const [currentlyRunning, setCurrentlyRunning] = useState({});
    const [genres, setGenres] = useState([]);
    const [movieQuery, setMovieQuery] = useState({});
    const [movieList, setMovieList] = useState({});

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const fetchedMovie = await getMovie(1);
                setMovie(fetchedMovie);

                const fetchedCurrentlyRunning = await getMovieList({ limit: 10 });
                setCurrentlyRunning(fetchedCurrentlyRunning);

                const fetchedGenres = await getGenres();
                setGenres(fetchedGenres);

                const fetchedMovieList = await getMovieList(movieQuery);
                setMovieList(fetchedMovieList);

            } catch (error) {
                console.error("Fel vid hämtning: ", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchInitialData();
    }, []);

    useEffect(() => {
        const delayTimer = setTimeout(async () => {
            const tmp = await getMovieList(movieQuery);
            setMovieList(tmp);
        }, 500);

        return () => {
            clearTimeout(delayTimer);
        };
    }, [movieQuery]);

    if (isLoading) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background" >
                <h1 className="text-2xl">Loading...</h1>
            </div>
        );
    }

    return  (
        <main style={{  display: "flex", flexDirection: "column", alignItems: "center", gap: "4vw",}}>
            <div style={{  display: "flex", flexDirection: "column", alignItems: "center"}}>
                <Header/>
                <MovieBigCard movie={movie} onHomePage={true}/>
            </div>
            <img src="/currentlyrunning.svg" className="w-[80vw]"/>
            <MovieStrip movieList={currentlyRunning.results}/>
            <MovieFilters initialGenres={genres} movieQuery={movieQuery} setMovieQuery={setMovieQuery}/>
            <MovieGrid result={movieList} movieQuery={movieQuery} setMovieQuery={setMovieQuery} />
            <Footer/>
        </main>
    );
}

/**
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

const currentlyRunning = {
    page: 1,
    limit: 10,
    total: 50,
    totalPages: 5,
    movieList: [
        {
            id: 21,
            title: 'Alien',
            year: 1979,
            releaseDate: '1979-05-25',
            genres: ['Sci-Fi', 'Horror'],
            description: 'The crew of a commercial spacecraft encounter a deadly lifeform after investigating an unknown transmission.',
            rating: 8.5,
            votes: 950000,
            runtime: 117,
            director: 'Ridley Scott',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'English',
            country: 'USA',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Alien',
            trailerUrl: 'https://www.youtube.com/results?search_query=Alien+1979+trailer'
        },
        {
            id: 45,
            title: 'Amelie',
            year: 2001,
            releaseDate: '2001-04-25',
            genres: ['Sci-Fi', 'Horror'],
            description: 'Amelie is an innocent and naive girl in Paris with her own sense of justice. She decides to help those around her and, along the way, discovers love.',
            rating: 8.3,
            votes: 770000,
            runtime: 122,
            director: 'Jean-Pierre Jeunet',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'French',
            country: 'France',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Amelie',
            trailerUrl: 'https://www.youtube.com/results?search_query=Amelie+2001+trailer'
        },
        {
            id: 33,
            title: 'Avengers: Endgame',
            year: 2019,
            releaseDate: '2019-04-26',
            genres: ['Sci-Fi', 'Horror'],
            description: "After the devastating events of Infinity War, the remaining Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
            rating: 8.4,
            votes: 1250000,
            runtime: 181,
            director: 'Anthony Russo',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'English',
            country: 'USA',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Avengers+Endgame',
            trailerUrl: 'https://www.youtube.com/results?search_query=Avengers+Endgame+trailer'
        },
        {
            id: 19,
            title: 'Back to the Future',
            year: 1985,
            releaseDate: '1985-07-03',
            genres: ['Sci-Fi', 'Horror'],
            description: 'Marty McFly is accidentally sent thirty years into the past in a time-travelling DeLorean and must make sure his parents fall in love.',
            rating: 8.5,
            votes: 1250000,
            runtime: 116,
            director: 'Robert Zemeckis',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'English',
            country: 'USA',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Back+to+the+Future',
            trailerUrl: 'https://www.youtube.com/results?search_query=Back+to+the+Future+trailer'
        },
        {
            id: 34,
            title: 'Blade Runner 2049',
            year: 2017,
            releaseDate: '2017-10-06',
            genres: ['Sci-Fi', 'Horror'],
            description: "A young Blade Runner's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
            rating: 8,
            votes: 650000,
            runtime: 164,
            director: 'Denis Villeneuve',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'English',
            country: 'USA',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Blade+Runner+2049',
            trailerUrl: 'https://www.youtube.com/results?search_query=Blade+Runner+2049+trailer'
        },
        {
            id: 31,
            title: 'Casablanca',
            year: 1942,
            releaseDate: '1943-01-23',
            genres: ['Sci-Fi', 'Horror'],
            description: 'A cynical American expatriate struggles to decide whether or not to help his former lover and her fugitive husband escape the Nazis in French Morocco.',
            rating: 8.5,
            votes: 600000,
            runtime: 102,
            director: 'Michael Curtiz',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'English',
            country: 'USA',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Casablanca',
            trailerUrl: 'https://www.youtube.com/results?search_query=Casablanca+1942+trailer'
        },
        {
            id: 22,
            title: 'Coco',
            year: 2017,
            releaseDate: '2017-11-22',
            genres: ['Sci-Fi', 'Horror'],
            description: "Aspiring musician Miguel, confronted with his family's ban on music, enters the Land of the Dead to find his great-great-grandfather, a legendary singer.",
            rating: 8.4,
            votes: 600000,
            runtime: 105,
            director: 'Lee Unkrich',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'English',
            country: 'USA',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Coco',
            trailerUrl: 'https://www.youtube.com/results?search_query=Coco+2017+trailer'
        },
        {
            id: 23,
            title: 'Django Unchained',
            year: 2012,
            releaseDate: '2012-12-25',
            genres: ['Sci-Fi', 'Horror'],
            description: 'With the help of a German bounty-hunter, a freed slave sets out to rescue his wife from a brutal Mississippi plantation owner.',
            rating: 8.5,
            votes: 1650000,
            runtime: 165,
            director: 'Quentin Tarantino',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'English',
            country: 'USA',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Django+Unchained',
            trailerUrl: 'https://www.youtube.com/results?search_query=Django+Unchained+trailer'
        },
        {
            id: 41,
            title: 'Dune',
            year: 2021,
            releaseDate: '2021-10-22',
            genres: ['Sci-Fi', 'Horror'],
            description: "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions of a dark future.",
            rating: 8,
            votes: 800000,
            runtime: 155,
            director: 'Denis Villeneuve',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'English',
            country: 'USA',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Dune',
            trailerUrl: 'https://www.youtube.com/results?search_query=Dune+2021+trailer'
        },
        {
            id: 49,
            title: 'Everything Everywhere All at Once',
            year: 2022,
            releaseDate: '2022-03-25',
            genres: ['Sci-Fi', 'Horror'],
            description: 'An aging Chinese immigrant is swept up in an insane adventure in which she alone can save existence by exploring other universes connecting with the lives she could have led.',
            rating: 7.8,
            votes: 600000,
            runtime: 139,
            director: 'Daniel Kwan',
            cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt'],
            language: 'English',
            country: 'USA',
            posterUrl: 'https://placehold.co/342x513/1f2937/ffffff/png?text=Everything+Everywhere+All+at+Once',
            trailerUrl: 'https://www.youtube.com/results?search_query=Everything+Everywhere+All+at+Once+trailer'
        }
    ]
}

const genres = [
    "Action",
    "Adventure",
    "Animation",
    "Biography",
    "Comedy",
    "Crime",
    "Drama",
    "Family",
    "Fantasy",
    "History",
    "Horror",
    "Music",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Thriller",
    "War",
    "Western"
]
**/