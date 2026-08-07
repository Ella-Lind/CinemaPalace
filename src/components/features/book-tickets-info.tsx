'use client'
import { useState, } from 'react';

export default function BookTicketsInfo({ nrOfTickets, setNrOfTickets }: { nrOfTickets: nr, setNrOfTickets: (n: number) => void}) {
    return (
        /* seat info */
        <section className="flex flex-row gap-[0.5vw]" >
            <div className="card flex flex-row justify-center items-center gap-2 p-2" >
                <div className="w-[1vw] h-[1vw] bg-gold rounded" />
                <p className="text-gold font-paragraf" >
                    Premium
                </p>
            </div>
            <div className="card flex flex-row justify-center items-center gap-2 p-2" >
                <div className="w-[1vw] h-[1vw] bg-red rounded" />
                <p className="text-gold font-paragraf" >
                    Standard
                </p>
            </div>

            {/* Ticket nr control */}
            <div className="card flex flex-row justify-center items-center gap-6 p-2" >
                <p className="text-gold" >
                    Number of Tickets
                </p>
                <div className="flex flex-row gap-2 h-full" >
                    <button className="text-gold" onClick={() => setNrOfTickets(nrOfTickets+1)} >
                        +
                    </button>
                    <div className="bg-gold h-full w-[1px]" />
                    <p className="text-gold" >
                        {nrOfTickets}
                    </p>
                    <div className="bg-gold h-full w-[1px]" />
                    <button className="text-gold" onClick={() => setNrOfTickets(nrOfTickets-1)} >
                        -
                    </button>
                </div>
            </div>

            {/* Date select */}
            <div className="card flex flex-row justify-center items-center gap-6 p-2" >
                <p className="text-gold" >
                    Show
                </p>
                <div className="bg-gold h-full w-[1px]" />
                <select className="bg-foreground text-gold outline-none appearance-none" >
                    { showtimes.map((time) => (
                        <option key={time} value={time}>
                            {time}
                        </option>
                    ))}
                </select>
            </div>
        </section>
    );
}

const showtimes = [
    "March 15 at 2:30 PM",
    "March 15 at 7:45 PM",
    "March 16 at 11:00 AM",
    "March 16 at 3:15 PM",
    "March 16 at 8:00 PM",
    "March 17 at 10:30 AM",
    "March 17 at 1:45 PM",
    "March 17 at 6:00 PM",
    "March 18 at 2:00 PM",
    "March 18 at 9:15 PM",
];