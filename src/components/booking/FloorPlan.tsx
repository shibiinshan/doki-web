import React from "react";
import { useBooking, MOCK_DESKS, Desk } from "@/contexts/BookingContext";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface FloorPlanProps {
    date: Date;
    onDeskSelect?: (deskId: string) => void;
}

export const FloorPlan: React.FC<FloorPlanProps> = ({ date, onDeskSelect }) => {
    const { getDeskBooking, myBookedDesk, bookDesk, cancelDeskBooking } = useBooking();
    const myDeskId = myBookedDesk(date);

    const handleDeskClick = (desk: Desk) => {
        if (myDeskId === desk.id) {
            cancelDeskBooking(date);
            return;
        }

        // Check if booked by others
        if (getDeskBooking(date, desk.id) && myDeskId !== desk.id) {
            return; // Already booked
        }

        // Book it
        bookDesk(date, desk.id);
        if (onDeskSelect) onDeskSelect(desk.id);
    };

    return (
        <div className="w-full aspect-square md:aspect-video bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 relative overflow-hidden">
            <div className="absolute top-4 left-4 flex gap-4 text-xs font-medium bg-white/80 p-2 rounded-lg backdrop-blur-sm shadow-sm z-10">
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-green-500" />
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-blue-600" />
                    <span>My Desk</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-red-400" />
                    <span>Booked</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-gray-300" />
                    <span>Reserved Team</span>
                </div>
            </div>

            <div className="absolute inset-0 p-10">
                {MOCK_DESKS.map((desk) => {
                    const isMine = myDeskId === desk.id;
                    const isBooked = !isMine && getDeskBooking(date, desk.id);
                    const isTeamReserved = desk.type === 'RESERVED_TEAM';

                    let bgClass = "bg-green-500 hover:bg-green-600";
                    let cursorClass = "cursor-pointer";

                    if (isMine) {
                        bgClass = "bg-blue-600 shadow-glow ring-2 ring-blue-300";
                    } else if (isBooked) {
                        bgClass = "bg-red-400 cursor-not-allowed";
                        cursorClass = "cursor-not-allowed";
                    } else if (isTeamReserved) {
                        // For now treating team reserved as bookable but visually distinct, or could be 'gray' if strictly reserved
                        bgClass = "bg-gray-300 hover:bg-green-500";
                    }

                    return (
                        <motion.div
                            key={desk.id}
                            className={cn(
                                "absolute w-10 h-10 rounded-lg flex items-center justify-center text-[10px] font-bold text-white transition-colors shadow-sm",
                                bgClass,
                                cursorClass
                            )}
                            style={{
                                left: desk.x,
                                top: desk.y
                            }}
                            onClick={() => handleDeskClick(desk)}
                            whileHover={!isBooked ? { scale: 1.2 } : {}}
                            whileTap={!isBooked ? { scale: 0.9 } : {}}
                        >
                            {isMine ? "ME" : desk.label}
                        </motion.div>
                    );
                })}
            </div>

            {/* Decorative Floor Elements */}
            <div className="absolute bottom-0 right-0 p-4 opacity-10 pointer-events-none">
                <span className="text-8xl font-black">FLOOR 1</span>
            </div>
        </div>
    );
};
