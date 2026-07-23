'use client'
import { useState, } from 'react';

export default function MovieFilters({ initialGenres }: { initialGenres: string[]}) {
    const [genres, setGenres] = useState(
        initialGenres.map(genre => ({ name: genre, active: false }))
    );

    const toggleGenre = (index: number) => {
        setGenres(prev => prev.map((genre, i) =>
            i === index ? { ...genre, active: !genre.active } : genre
        ));
    };

    const [sortBy, setSortBy] = useState('Sort by...');
    const [asc, setAsc] = useState(false);

    return (
        <div className="flex flex-col w-[90vw] gap-[1vw]">

            {/* Top Decorations */}
            <div className="flex flex-col gap-[0.5vw]" >
                <div className="w-full h-[0.1vw] bg-gold" />
                <div className="w-full h-[0.3vw] bg-gold" />
            </div>
            
            {/* Filters nad Search */}
            <div className="flex flex-row gap-2" >
                <div className="flex flex-col w-[30vw]">
                    <div className="flex flex-row gap-[0.5vw]" >
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="pill border-gold text-gold w-[27vw] p-2"
                        >
                            <option value="rating">Rating</option>
                            <option value="year">Year</option>
                            <option value="title">Title</option>
                            <option value="votes">Votes</option>
                            <option value="runtime">Runtime</option>
                        </select>
                        <button
                            onClick={() => setAsc(!asc)}
                            className="pill px-3 py-2 text-gold"
                        >
                            {asc ? '↑' : '↓'}
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-6 grid-rows-3 w-[60vw] gap-[1vw]">
                    {
                        genres.map((genre, i) => (
                            <div
                                key={genre.name}
                                className={`pill flex items-center justify-center text-gold ${genre.active ? 'active' : ''}`}
                                onClick={() => toggleGenre(i)}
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
        </div>
    )
}