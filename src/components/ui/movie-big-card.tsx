import { Movie } from "@/types";

export default function MovieBigCard({ movie }: { movie: Movie }){ // TODO better name
    return (
        <div className= "card flex flex-col items-left w-240 gap-2 p-4" >
            <div className= "flex flex-row items-left gap-130">
                <h1 className="font-title text-2xl text-gold">
                    { movie.title }
                </h1>
                <img src="/ribbon.svg" alt="Today in imax" className="w-30  h-auto" />
            </div>
            <div className= "flex flex-row items-center gap-10 w-fill">
                <iframe
                    src= { movie.trailerUrl }
                    width="w-2/3"
                    height="auto"
                    allowFullScreen
                />
                <div className= "flex flex-col items-left gap-2" >
                    <p className= "font-paragraf text-base text-gold w-full">
                       { movie.description }
                    </p>
                    <hr className="border-gold w-full" />
                    <h1 className= "font-paragraf text-base text-gold font-bold">
                        Starring
                    </h1>
                    <p className= "ont-paragraf text-base text-gold" >{movie.cast.join(", ")}</p>
                    <hr className="border-gold w-full" />
                    <p className= "ont-paragraf text-base text-gold" >{movie.genres.join(", ")}</p>
                    <img src="/Ticket.svg" alt="get ticket" className="w-50 h-auto" />
                </div>
            </div>
        </div>
    )
}