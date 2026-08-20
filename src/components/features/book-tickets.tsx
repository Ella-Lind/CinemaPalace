'use client'
import BookTicketsInfo from "./book-tickets-info";
import TicketPricing from "./book-tickets-pricing";
import SeatRow from "@/components/ui/seat-row";
import { Seat, SeatStatus, SelectedSeat } from "@/types/index";
import { useState, } from 'react';

export default function BookTickets() {
    const [nrOfTickets, setNrOfTickets] = useState(1);
    const [cinema, setSeats] = useState<Seat[][]>(initialCinema);
    const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([]);

    const toggleSeats = (rowIndex: number, start: number, end: number) => {
        const isDeselecting = cinema[rowIndex][start].status === SeatStatus.Selected;
        setSeats(prev => prev.map((row, rIdx) => {
            if (rIdx !== rowIndex) return row;
            return row.map((seat, cIdx) => {
                if (cIdx < start || cIdx > end) return seat;
                return {
                    ...seat,
                    status: seat.status === SeatStatus.Available
                        ? SeatStatus.Selected
                        : SeatStatus.Available
                };
            });
        }));

        if (isDeselecting) {
            setSelectedSeats([]);
        } else {
            const newSeats = Array.from({ length: end - start + 1 }, (_, i) => ({
                row: rowIndex,
                col: start + i,
                isPremium: cinema[rowIndex][start + i].isPremium,
            }));
            setSelectedSeats(prev => [...prev, ...newSeats]);
        }
    };

    return (
        <article className="card flex flex-col w-[90vw] items-center p-[2vw]" >
            <BookTicketsInfo nrOfTickets={nrOfTickets} setNrOfTickets={setNrOfTickets} />

            <section >
                <img src="/screen.svg" className="w-full -mb-[4vw] -mt-[1vw]" />
                <div className="flex flex-col gap-1" >
                    {cinema.map((row, rowIndex) => (
                        <div key={rowIndex} className={rowIndex === 3 ? 'mt-[1.5vw]' : ''}>
                            <SeatRow
                                seats={row}
                                row={rowIndex}
                                nrOfTickets={nrOfTickets}
                                toggleSeats={toggleSeats}
                                hasSelected={selectedSeats.length > 0}
                            />
                        </div>
                    ))}
                </div>
            </section>

            <div className="mt-[4vw]">
                <TicketPricing seats={selectedSeats} />
            </div>

        </article>
    );
}

const createSeat = (row: number, col: number, isPremium: boolean): Seat => ({
    id: `${row}-${col}`,
    status: SeatStatus.Available,
    isPremium,
});

const initialCinema: Seat[][] = [
    // row 1 - 17 seats
    Array.from({ length: 17 }, (_, i) => createSeat(1, i, false)),
    // row 2 - 20 seats
    Array.from({ length: 20 }, (_, i) => createSeat(2, i, false)),
    // row 3 - 22 seats
    Array.from({ length: 22 }, (_, i) => createSeat(3, i, false)),
    // row 4 - 24 seats, all premium
    Array.from({ length: 24 }, (_, i) => createSeat(4, i, true)),
    // row 5 - 25 seats, middle 11 premium
    Array.from({ length: 25 }, (_, i) => createSeat(5, i, i >= 7 && i <= 17)),
    // row 6 - 25 seats, middle 13 premium
    Array.from({ length: 25 }, (_, i) => createSeat(6, i, i >= 6 && i <= 18)),
    // row 7 - 28 seats, middle 17 premium
    Array.from({ length: 28 }, (_, i) => createSeat(7, i, i >= 6 && i <= 21)),
];