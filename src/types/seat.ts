import SeatStatus from "./seat-status";

export type Seat = {
    id: string;
    status: SeatStatus;
    isPremium: boolean;
}