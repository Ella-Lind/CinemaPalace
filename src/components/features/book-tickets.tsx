'use client'
import { useState, } from 'react';

export default function BookTickets() {
    const [nrOfTickets, setNrOfTickets] = useState(1);

    return (
        <article className="card w-[90vw] p-2" >
            {/* Date & ticket control/ info */}
            <div className="flex flex-row justify-center gap-[0.5vw]" >
                <div className="card flex flex-row justify-center items-center gap-1 p-1" >
                    <div className="w-[1vw] h-[1vw] bg-gold rounded" />
                    <p className="text-gold font-paragraf" >
                        Premium
                    </p>
                </div>
                <div className="card flex flex-row justify-center items-center gap-1 p-1" >
                    <div className="w-[1vw] h-[1vw] bg-red rounded" />
                    <p className="text-gold font-paragraf" >
                        Standard
                    </p>
                </div>
            </div>
            {/* Seat selection */}
            {/* Pricing Summary */}
        </article>
    );
}