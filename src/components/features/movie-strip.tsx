'use client';
import Link from "next/link";
import { useRef, useEffect, useState, } from 'react';
import { Movie } from "@/types";
import { motion, useMotionValue } from 'motion/react';

function FilmStripUnit({ movie, speedRef }: { movie: Movie, speedRef: RefObject<number> }) {
    const [popupSide, setPopupSide] = useState<'left' | 'right'>('right');
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseEnter = () => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const popupWidth = window.innerWidth * 0.30;

            if (rect.right + popupWidth > window.innerWidth) {
                setPopupSide('left');
            } else {
                setPopupSide('right');
            }
        }
    };

    return (
        <div className="flex flex-col items-center shrink-0 gap-[0.5vw]">
            <img src="/film-strip-perforation.svg" className="w-[10vw] h-[1.1vw] shrink-0" ref={containerRef}/>

            <div className="relative group shrink-0 }" onMouseEnter={handleMouseEnter} >

                {/* Poster */}
                <div className="w-[10vw] h-[15vw] shrink-0 overflow-hidden">
                    <Link href={`/movie/${movie.id}`}>
                        <motion.img
                            src={movie.posterUrl}
                            className="w-[10vw] h-[15vw] object-cover shrink-0 pointer-events-auto"
                            whileHover={{ scale: 1.2 }}
                            onMouseEnter={() => speedRef.current = 0 } onMouseLeave={() => speedRef.current = 30 }
                        />
                    </Link>
                </div>

                {/* Summary hover popup */}
                <div className={`card absolute h-[17vw] w-[30vw] top-1/2 -translate-y-1/2
                                opacity-0 group-hover:opacity-100
                                transition-opacity duration-300
                                pointer-events-none z-20 p-[1vw]
                                ${popupSide === 'right' ? 'left-[105%]' : 'right-[105%]'}`}>
                        <h1 className="font-paragraf text-gold font-bold text-[1.6vw]" >Summary</h1>
                        <p className="font-paragraf text-gold text-[1.5vw]" > { movie.description } </p>
                </div>
            </div>

            <img src="/film-strip-perforation.svg" className="w-[10vw] h-[1.1vw] shrink-0" />
        </div>
    )
}

export default function MovieStrip({ movieList }: { movieList: Movie[] }) {
    const x = useMotionValue(0);
    const speedRef = useRef(30);
    const stripRef = useRef<HTMLDivElement>(null);
    let currentX = 0;

    useEffect(() => {
        let rafId: number;
        let lastTime: number | null = null;

        function animate(timestamp: number) {
            if (!lastTime) lastTime = timestamp;
            const delta = timestamp - lastTime;
            lastTime = timestamp;

            currentX -= (speedRef.current * delta) / 1000;

            const totalWidth = ((window.innerWidth * 0.1) + (window.innerWidth * 0.009)) * movieList.length;
                                     // (movie width + gap width) * nrOfMovies

            if (currentX <= -totalWidth) currentX += totalWidth;
            if (currentX >= 0) currentX -= totalWidth;

            x.set(currentX);
            rafId = requestAnimationFrame(animate);
        }

        rafId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(rafId);
    }, []);

    return (
        <div className="relative flex flex-col gap-[0.9vw] p-[0.5vw] items-start w-full bg-[#120C0C] overflow-hidden">
            <motion.div
                ref={stripRef}
                style={{ x }}
                className="flex flex-row items-start gap-[0.9vw]"
            >
                {[...movieList, ...movieList].map((movie, i) => (
                    <FilmStripUnit key={`${movie.title}-${i}`} movie={movie} speedRef={speedRef}/>
                ))}
            </motion.div>
            <div className="absolute inset-0 flex pointer-events-none justify-between">
                <div className="w-1/6 h-full pointer-events-auto" onMouseEnter={() => speedRef.current = -100} onMouseLeave={() => speedRef.current = -30 } />
                <div className="w-1/6 h-full pointer-events-auto" onMouseEnter={() => speedRef.current = 100} onMouseLeave={() => speedRef.current = 30 }/>
            </div>
            <div
                className="absolute z-10 inset-0 pointer-events-none"
                style={{boxShadow: "inset 50px 0 150px -20px rgba(11, 10, 16, 0.9), inset -50px 0 150px -20px rgba(11, 10, 16, 0.9)"}}
            />
        </div>
    )
}
