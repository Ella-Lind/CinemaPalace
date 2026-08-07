import { Seat, SeatStatus } from "@/types";
import { useState, } from 'react';

function Seat({ seat, isHighlighted }: { seat: Seat, isHighlighted: boolean }) {
    if (isHighlighted) {
        return <div className={'w-6 h-5 rounded-t-full border-t-2 border-x-2 bg-accent border-accent'} />
    }

    const colorsPremium = {
        available: 'bg-gold border-gold',
        selected: 'bg-accent border-accent',
        taken: 'bg-dark-gold border-dark-gold',
    };

    const colorsStandard = {
        available: 'bg-red border-red',
        selected: 'bg-accent border-accent',
        taken: 'bg-dark-red border-dark-red',
    };

    if (seat.isPremium) {
        return (
            <div className={`w-6 h-5 rounded-t-full border-t-2 border-x-2 ${colorsPremium[seat.status]}`} />
        );
    } else {
        return (
            <div className={`w-6 h-5 rounded-t-full border-t-2 border-x-2 ${colorsStandard[seat.status]}`} />
        );
    }
}

export default function SeatRow({ seats, row, nrOfTickets, hasSelected, toggleSeats }: {
    seats: Seat[], nrOfTickets: number, row: number, hasSelected: boolean,
    toggleSeats: (rowIndex: number, start: number, end: number) => void
}) {

    const [hoveredSeat, setHoveredSeat] = useState<{ col: number} | null>(null);

    const isHighlighted = (colIndex: number) => {
        if (!hoveredSeat) return false;
        const { start, end } = getHighlightedRange(hoveredSeat.col, seats.length, nrOfTickets);
        return colIndex >= start && colIndex <= end;
    };

    const getHighlightedRange = (hoveredCol: number, rowLength: number, nrOfTickets: number) => {
        const half = Math.floor(nrOfTickets / 2);
        const isEven = nrOfTickets % 2 === 0;

        let start = hoveredCol - half + (isEven ? 1 : 0);
        let end = hoveredCol + half;

        if (start < 0) {
            end = Math.min(rowLength - 1, end + Math.abs(start));
            start = 0;
        }
        if (end >= rowLength) {
            start = Math.max(0, start - (end - rowLength + 1));
            end = rowLength - 1;
        }

        return { start, end };
    };

    const findSelectedRange = (seats: Seat[], colIndex: number): { start: number, end: number } => {
        let start = colIndex;
        let end = colIndex;

        while (start > 0 && seats[start - 1].status === SeatStatus.Selected) {
            start--;
        }

        while (end < seats.length - 1 && seats[end + 1].status === SeatStatus.Selected) {
            end++;
        }

        return { start, end };
    };

    return (
        <div className="relative">
            <div className="flex flex-row gap-1 justify-center">
                {seats.map((seat, colIndex) => (
                    <Seat key={seat.id} seat={seat} isHighlighted={isHighlighted(colIndex, seat)} />
                ))}
            </div>

            <div className="absolute inset-0 flex flex-row gap-1 justify-center" onMouseLeave={() => setHoveredSeat(null)} >
                {seats.map((seat, colIndex) => (
                    <div
                        key={seat.id}
                        className="w-6 h-5 cursor-pointer"
                        onMouseEnter={() => { if(!hasSelected) setHoveredSeat({ col: colIndex })}}
                        onClick={() => {
                            if(!hasSelected) {
                                const { start, end } = getHighlightedRange(colIndex, seats.length, nrOfTickets);
                                toggleSeats(row, start, end);
                            } else if (hasSelected && seat.status === SeatStatus.Selected) {
                                const { start, end } = findSelectedRange(seats, colIndex);
                                toggleSeats(row, start, end);
                            }
                        }}
                    />
                ))}
            </div>
        </div>
    );
}