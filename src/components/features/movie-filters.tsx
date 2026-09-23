'use client'
import { useState, } from 'react';
import MovieQuery from '@types';

export default function MovieFilters({ initialGenres, movieQuery, setMovieQuery}: { MovieFiltersProps, initialGenres: string[]}) {
    const [genres, setGenres] = useState(
        initialGenres.map(genre => ({ name: genre, active: false }))
    );

    const toggleGenre = (index: number) => {
        setGenres(prev => prev.map((genre, i) => {
            if (genre.active) return { ...genre, active: !genre.active }
            else return i === index ? { ...genre, active: !genre.active } : genre
        }));
    };

    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('Sort by...');
    const [asc, setAsc] = useState(false);


    return (
        <section className="flex flex-col w-[90vw] gap-[1vw]">

            {/* Top Decorations */}
            <div className="flex flex-col gap-[0.5vw]" >
                <div className="w-full h-[0.1vw] bg-gold" />
                <div className="w-full h-[0.3vw] bg-gold" />
            </div>
            
            {/* Search bar */}
            <div className="flex flex-row gap-[2vw]" >
                <div className="flex flex-col w-auto justify-between">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setMovieQuery({ ...movieQuery, search: e.target.value }); }}
                            className="bg-background text-gold border border-border rounded px-4 py-2 pl-12
                             outline-none focus:border-gold placeholder:text-gold/50 text-[1.5vw]"
                        />
                        <img src="/search_icon.svg" className="absolute left-3 top-1/2 -translate-y-1/2 w-[1.5vw] h-auto color-gold" />
                    </div>

                    {/* sort */}
                    <div className="flex flex-row gap-[1vw]" >
                        <select
                            value={sortBy}
                            onChange={(e) => { setSortBy(e.target.value); setMovieQuery({ ...movieQuery, sort:e.target.value})} }
                            className="card border-gold text-gold text-[1.5vw] outline-none w-[27vw] p-2"
                        >
                            <option value="rating">Rating</option>
                            <option value="year">Year</option>
                            <option value="title">Title</option>
                            <option value="votes">Votes</option>
                            <option value="runtime">Runtime</option>
                        </select>
                        <button
                            onClick={() => { setAsc(!asc); setMovieQuery({ ...movieQuery, order:(asc ? "asc" : "desc")}) }}
                            className="card px-3 py-2 text-gold text-[1.5vw]"
                        >
                            {asc ? '↑' : '↓'}
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-6 grid-rows-3 w-[60vw] gap-[1vw]">
                    {
                        genres.map((genre, i) => (
                            <div
                                key={genre.name}
                                className={`card flex items-center justify-center text-gold text-[1.5vw] ${genre.active ? 'active' : ''}`}
                                onClick={() => {
                                    toggleGenre(i);
                                    setMovieQuery(prevQuery => ({
                                    ...prevQuery,
                                    genre: prevQuery.genre === genre.name ? "" : genre.name
                                }));}}
                            >
                                {genre.name}
                            </div>
                        ))
                    }
                </div>
            </div>

            {/* Bottom Decorations */}
            <div className="flex flex-col gap-[0.5vw]" >
                <div className="w-full h-[0.3vw] bg-gold" />
                <div className="w-full h-[0.1vw] bg-gold" />
            </div>
        </section>
    )
}