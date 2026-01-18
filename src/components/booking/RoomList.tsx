import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Clock, Users, Video, Mic, Monitor, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";
import { MOCK_ROOMS, Room, useBooking } from "@/contexts/BookingContext";
import { cn } from "@/lib/utils";

export const RoomList = () => {
    const { bookRoom } = useBooking();
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const [bookingDate, setBookingDate] = useState<string>(format(new Date(), "yyyy-MM-dd"));
    const [bookingTime, setBookingTime] = useState<string>("09:00");
    const [bookingDuration, setBookingDuration] = useState<number>(60);
    const [purpose, setPurpose] = useState("");
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleBook = () => {
        if (selectedRoom && purpose) {
            bookRoom({
                roomId: selectedRoom.id,
                date: bookingDate,
                time: bookingTime,
                duration: bookingDuration,
                purpose: purpose
            });
            setIsDialogOpen(false);
            setPurpose("");
        }
    };

    const FeatureIcon = ({ feature }: { feature: string }) => {
        if (feature.includes("Video")) return <Video className="w-4 h-4 text-blue-500" />;
        if (feature.includes("Audio")) return <Mic className="w-4 h-4 text-purple-500" />;
        if (feature.includes("Screen") || feature.includes("Projector")) return <Monitor className="w-4 h-4 text-orange-500" />;
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 px-1">
                <div className="w-7 h-7 rounded-lg bg-primary/5 flex items-center justify-center">
                    <Monitor className="w-3.5 h-3.5 text-primary" />
                </div>
                <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Available Zones</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_ROOMS.map(room => (
                    <div key={room.id} className="p-4 rounded-2xl border border-border/10 glass-effect group transition-all hover:border-primary/20 hover:scale-[1.01]">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className="text-base font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">{room.name}</h3>
                                <div className="mt-1.5 flex items-center gap-2">
                                    <span className={cn(
                                        "text-[9px] font-black px-2 py-0.5 rounded-lg border uppercase tracking-wider",
                                        room.type === 'CONFERENCE' ? "bg-purple-500/10 text-purple-500 border-purple-500/20" : "bg-primary/10 text-primary border-primary/20"
                                    )}>
                                        {room.type === 'CONFERENCE' ? 'Conference' : 'Standard'}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-muted-foreground bg-white/5 px-2 py-1 rounded-lg border border-border/5">
                                <Users className="w-3.5 h-3.5" />
                                <span className="text-xs font-mono font-bold">{room.capacity}</span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 my-4">
                            {room.features.map(f => (
                                <div key={f} className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-white/5 border border-border/5 px-2 py-1.5 rounded-xl">
                                    <FeatureIcon feature={f} />
                                    <span className="opacity-70">{f}</span>
                                </div>
                            ))}
                        </div>

                        <Dialog open={isDialogOpen && selectedRoom?.id === room.id} onOpenChange={(open) => {
                            setIsDialogOpen(open);
                            if (open) setSelectedRoom(room);
                        }}>
                            <DialogTrigger asChild>
                                <Button className="w-full h-9 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all gradient-primary shadow-sm hover:opacity-90" onClick={() => setSelectedRoom(room)}>
                                    {room.type === 'CONFERENCE' ? 'Request Room' : 'Initiate Session'}
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="glass-effect border-border/10 rounded-3xl max-w-sm">
                                <DialogHeader className="space-y-1">
                                    <DialogTitle className="text-xl font-bold tracking-tight text-foreground">
                                        {room.type === 'CONFERENCE' ? 'Request' : 'Launch'} {room.name}
                                    </DialogTitle>
                                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Zone Reservation Protocol</p>
                                </DialogHeader>

                                <div className="space-y-4 py-4">
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Date</label>
                                            <div className="relative">
                                                <CalendarIcon className="w-3.5 h-3.5 absolute left-3 top-2.5 text-primary" />
                                                <input
                                                    type="date"
                                                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-border/10 bg-white/5 text-sm focus:ring-1 focus:ring-primary/30 outline-none transition-all"
                                                    value={bookingDate}
                                                    onChange={(e) => setBookingDate(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Time</label>
                                            <div className="relative">
                                                <Clock className="w-3.5 h-3.5 absolute left-3 top-2.5 text-primary" />
                                                <input
                                                    type="time"
                                                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-border/10 bg-white/5 text-sm focus:ring-1 focus:ring-primary/30 outline-none transition-all"
                                                    value={bookingTime}
                                                    onChange={(e) => setBookingTime(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Duration (min)</label>
                                        <div className="flex gap-2">
                                            {[30, 60, 90, 120].map(mins => (
                                                <button
                                                    key={mins}
                                                    onClick={() => setBookingDuration(mins)}
                                                    className={cn(
                                                        "flex-1 py-1.5 text-xs font-black uppercase tracking-widest rounded-xl border transition-all",
                                                        bookingDuration === mins
                                                            ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                                            : "bg-white/5 border-border/10 text-muted-foreground hover:bg-white/10"
                                                    )}
                                                >
                                                    {mins}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Focus Target</label>
                                        <textarea
                                            className="w-full p-3 rounded-xl border border-border/10 bg-white/5 text-sm min-h-[70px] focus:ring-1 focus:ring-primary/30 outline-none transition-all placeholder:text-muted-foreground/30"
                                            placeholder="What is the objective?"
                                            value={purpose}
                                            onChange={(e) => setPurpose(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <DialogFooter className="flex-row gap-2">
                                    <Button variant="ghost" className="flex-1 h-10 rounded-xl font-black text-[10px] uppercase tracking-widest" onClick={() => setIsDialogOpen(false)}>
                                        Abort
                                    </Button>
                                    <Button className="flex-[2] h-10 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] gradient-primary shadow-sm" onClick={handleBook} disabled={!purpose}>
                                        Confirm
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                ))}
            </div>
        </div>
    );
};
