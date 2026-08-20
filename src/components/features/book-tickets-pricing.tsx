'use client'
import { useState, } from 'react';
import { SelectedSeat, } from "@/types/index"

export default function TicketPricing({ seats }: { seats: SelectedSeat[] }) {
    const priceSum = seats.reduce((sum, seat) => sum + (seat.isPremium ? 169 : 139), 0);

    return (
        <section className="card flex flex-row w-[45vw] justify-between p-[1vw]">
            <div className="flex flex-col w-[27vw]">
                <div className="flex flex row gap-[3vw]">
                    <p className="font-paragraf text-red text-[0.8vw]" >
                        Type
                    </p>
                    <p className="font-paragraf text-red text-[0.8vw]" >
                        Row Seat
                    </p>
                </div>
                {
                    seats.map((seat, i) => {
                        const type = seat.isPremium ? 'Premium' : 'Standard';
                        const price = seat.isPremium ? 169 : 139;

                        return (
                            <div className="flex flex row justify-between" >
                                <div className="flex flex row gap-[1.5vw]">
                                    <p className="font-paragraf text-gold">
                                        {type}
                                    </p>
                                    <p className="font-paragraf text-gold">
                                        {seat.row}
                                    </p>
                                    <p className="font-paragraf text-gold">
                                        {seat.col}
                                    </p>
                                </div>
                                <p className="font-paragraf text-gold">
                                    {price} SEK
                                </p>
                            </div>
                    );})
                }
                <div className="w-full h-[0.1vw] bg-gold" />
                <div className="flex flex-row w-full justify-between" >
                    <p className="font-paragraf text-gold text-bold" >
                        Total
                    </p>
                    <p className="font-paragraf text-gold text-bold" >
                        {priceSum} SEK
                    </p>
                </div>

            </div>
            <img src="/tickets.svg" className="w-[13vw] h-auto"/>
        </section>
    );
}