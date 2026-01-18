import React, { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Briefcase, Home, Plane, CalendarOff } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { FloorPlan } from "@/components/booking/FloorPlan";
import { TeamScheduleGrid } from "@/components/booking/TeamScheduleGrid";
import { Switch } from "@/components/ui/switch";
import { useBooking, WorkStatus } from "@/contexts/BookingContext";
import { TeamPresence } from "@/components/booking/TeamPresence";

const StatusDot = ({ status }: { status?: WorkStatus }) => {
    if (!status) return null;

    const colors = {
        OFFICE: "bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.4)]",
        WFH: "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.4)]",
        LEAVE: "bg-muted-foreground/40",
        TRAVEL: "bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.4)]",
    };

    return (
        <div className={cn("w-1.5 h-1.5 rounded-full mx-auto mt-1", colors[status])} />
    );
};

const WorkweekPage = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const { getDayStatus, setDayStatus } = useBooking();
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const daysInMonth = eachDayOfInterval({
        start: startOfMonth(currentDate),
        end: endOfMonth(currentDate),
    });

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

    const handleDayClick = (date: Date) => {
        setSelectedDate(date);
        setIsDialogOpen(true);
    };

    const handleStatusSelect = (status: WorkStatus) => {
        if (selectedDate) {
            setDayStatus(selectedDate, status);
            // setIsDialogOpen(false); // Keep open to show floor plan if office
        }
    };

    const statusOptions: { label: string; value: WorkStatus; icon: React.ElementType; color: string }[] = [
        { label: "Office", value: "OFFICE", icon: Briefcase, color: "text-primary bg-primary/5 border-primary/10" },
        { label: "WFH", value: "WFH", icon: Home, color: "text-blue-500 bg-blue-500/5 border-blue-500/10" },
        { label: "Leave", value: "LEAVE", icon: CalendarOff, color: "text-muted-foreground bg-muted border-border/20" },
        { label: "Travel", value: "TRAVEL", icon: Plane, color: "text-purple-500 bg-purple-500/5 border-purple-500/10" },
    ];

    return (
        <AppLayout>
            <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
                {/* Immersive Background */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full animate-slow-drift" />
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/3 blur-[80px] rounded-full animate-soft-pulse" />
                </div>

                <div className="relative z-10 p-4 sm:p-5 max-w-5xl mx-auto space-y-4">
                    <PageHeader
                        title="Workweek"
                        description="Plan your presence and coordinate with your team"
                    >
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" onClick={prevMonth} className="h-8 w-8 rounded-lg border-border/40">
                                <ChevronLeft className="w-3.5 h-3.5" />
                            </Button>
                            <span className="font-bold text-sm min-w-[110px] text-center tracking-tight">
                                {format(currentDate, "MMMM yyyy")}
                            </span>
                            <Button variant="outline" size="icon" onClick={nextMonth} className="h-8 w-8 rounded-lg border-border/40">
                                <ChevronRight className="w-3.5 h-3.5" />
                            </Button>
                        </div>
                    </PageHeader>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        <div className="lg:col-span-8 space-y-4">
                            <div className="glass-effect rounded-2xl border-border/20 p-5 shadow-sm">
                                <div className="grid grid-cols-7 mb-3">
                                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                                        <div key={day} className="text-center text-[10px] font-black text-muted-foreground uppercase tracking-widest py-1">
                                            {day}
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-7 gap-1.5">
                                    {/* Empty cells for start of month */}
                                    {Array.from({ length: startOfMonth(currentDate).getDay() }).map((_, i) => (
                                        <div key={`empty-${i}`} />
                                    ))}

                                    {daysInMonth.map((date) => {
                                        const status = getDayStatus(date)?.status;
                                        const isTodayDate = isToday(date);

                                        return (
                                            <button
                                                key={date.toISOString()}
                                                onClick={() => handleDayClick(date)}
                                                className={cn(
                                                    "relative aspect-square p-1.5 rounded-xl border transition-all hover:bg-primary/5 focus:outline-none focus:ring-1 focus:ring-primary/30 group",
                                                    isTodayDate ? "bg-primary/5 border-primary/40 ring-1 ring-primary/20" : "border-border/10 bg-card/30 backdrop-blur-sm",
                                                )}
                                            >
                                                <span className={cn(
                                                    "text-xs leading-none",
                                                    isTodayDate ? "font-black text-primary" : "text-foreground font-medium"
                                                )}>
                                                    {format(date, "d")}
                                                </span>
                                                <div className="absolute bottom-1.5 left-0 right-0">
                                                    <StatusDot status={status} />
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {[
                                    { label: "Office", color: "bg-primary", bg: "bg-primary/5" },
                                    { label: "WFH", color: "bg-blue-500", bg: "bg-blue-500/5" },
                                    { label: "Leave", color: "bg-muted-foreground/40", bg: "bg-muted/30" },
                                    { label: "Travel", color: "bg-purple-500", bg: "bg-purple-500/5" }
                                ].map((item) => (
                                    <div key={item.label} className={cn("flex items-center gap-2 p-2.5 rounded-xl border border-border/10", item.bg)}>
                                        <div className={cn("w-2 h-2 rounded-full", item.color)} />
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/70">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-4">
                            <TeamPresence />
                        </div>
                    </div>
                </div>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-3xl">
                    <DialogHeader>
                        <DialogTitle>
                            Planning for {selectedDate ? format(selectedDate, "MMMM d, yyyy") : ""}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-5 mt-4">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {statusOptions.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => handleStatusSelect(option.value)}
                                    className={cn(
                                        "flex flex-col items-center gap-2.5 p-4 rounded-2xl border-2 transition-all hover:opacity-90 relative overflow-hidden group",
                                        option.color,
                                        (selectedDate && getDayStatus(selectedDate)?.status === option.value) ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "border-transparent bg-muted/30"
                                    )}
                                >
                                    <option.icon className="w-5 h-5 relative z-10" />
                                    <span className="text-xs font-black uppercase tracking-widest relative z-10">{option.label}</span>
                                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            ))}
                        </div>

                        {selectedDate && getDayStatus(selectedDate)?.status === "OFFICE" && (
                            <div className="space-y-3 animation-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-foreground">Select a Desk</h3>
                                    <p className="text-sm text-muted-foreground">Click a green desk to book it</p>
                                </div>
                                <FloorPlan date={selectedDate} />
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </AppLayout >
    );
};

export default WorkweekPage;
