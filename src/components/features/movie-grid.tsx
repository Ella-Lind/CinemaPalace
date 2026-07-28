'use client'
import Movie from "@/types";
import MovieListResponse from "@/types";
import { useState, } from 'react';
import { motion } from 'motion/react';

export default function MovieGrid({ result }: { result: MovieListResponse }) {
    const [currentPage, setCurrentPage] = useState(1);

    const pages = Array.from({ length: result.totalPages }, (_, i) => i + 1);

    return ( // TODO add links to movie pages and add summary card, make movie thingy reusable ui component.
        <div className="flex flex-col items-center">
            {/* Movie grid */}
            <div className="grid grid-cols-4 w-[85vw] gap-[1vw] overflow-hidden" >
                {
                    result.movieList.map((movie, i) => (
                        <div key={movie.title} className="overflow-hidden" >
                            <motion.img
                                src={movie.posterUrl}
                                className="w-full h-full"
                                whileHover={{ scale: 1.2 }}
                            />
                        </div>
                    ))
                }
            </div>
            {/* Page Select */}
            <section className="grid w-[80vw] items-center">
                <nav className="row-start-1 col-start-1 flex flex-row items-center justify-center z-10 gap-1 w-full h-full">
                    <button
                        disabled={currentPage === 1}
                        className="text-gold text-[1vw] disabled:opacity-0 disabled:pointer-events-none"
                        onClick={() => setCurrentPage(currentPage-1)}
                    >
                        ←
                    </button>
                    {pages.map((page) => (
                        <button
                            key={page}
                            className={`text-gold text-[1vw] ${page === currentPage ? 'underline' : ''}`}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}
                    <button
                        disabled={currentPage === result.totalPages}
                        className="text-gold text-[1vw] disabled:opacity-0 disabled:pointer-events-none"
                        onClick={() => setCurrentPage(currentPage+1)}
                    >
                        →
                    </button>
                </nav>
                <img src="/pages.svg" className="row-start-1 col-start-1 w-full z-0" />
            </section>
        </div>
    )
}