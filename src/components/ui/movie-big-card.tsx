import { Movie } from "@/types";

export default function MovieBigCard({ movie, onHomePage }: { movie: Movie, onHomePage: boolean }){
    return (
        <article className= "card flex flex-col w-[90vw] gap-2 p-4" >
            <div className= "flex flex-row items-center overflow-visible gap-1px w-[92vw] justify-between ">
                <h1 className="font-title text-gold text-[2.5vw] whitespace-nowrap  h-[3vw]">
                    { movie.title }
                </h1>
                <img
                    src="/ribbon.svg"
                    disabled={onHomePage === false}
                    className="w-[18vw] disabled:opacity-0 disabled:pointer-events-none"
                />
            </div>

            <div className= "flex flex-row items-center gap-10 w-fill">
                {/* Trailer */}
                <iframe
                    src= { movie.trailerUrl }
                    style={{ width: `55vw`, height: 'auto', aspectRatio: '16 / 9' }}
                    allowFullScreen
                />
                {/* Summary ect */}
                <section className= "flex flex-col gap-2 items-center" >
                    <p className= "font-paragraf text-base text-gold text-[1.5vw] w-full">
                       { movie.description }
                    </p>
                    <div className="w-full h-[0.1vw] bg-gold" />
                    <h1 className= "font-paragraf text-base text-gold text-[1.5vw] font-bold">
                        Starring
                    </h1>
                    <p className= "ont-paragraf text-base text-gold text-[1.5vw]" >{movie.cast.join(", ")}</p>
                    <div className="w-full h-[0.1vw] bg-gold" />
                    <p className= "ont-paragraf text-base text-gold text-[1.5vw]" >{movie.genres.join(", ")}</p>
                    <nav className="flex justify-between w-fill" >
                        <img
                            src="/Ticket.svg"
                            disabled={onHomePage === false}
                            className="w-[18vw] disabled:opacity-0 disabled:pointer-events-none"
                        />
                    </nav>
                </section>
            </div>
        </article>
    )
}