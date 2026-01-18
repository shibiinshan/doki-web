import React from "react";
import { useBooking, WorkStatus } from "@/contexts/BookingContext";
import { cn } from "@/lib/utils";
import { addDays, format, startOfToday } from "date-fns";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export const TeamScheduleGrid = () => {
    const { teamStatuses } = useBooking();
    const today = startOfToday();
    const next7Days = Array.from({ length: 7 }).map((_, i) => addDays(today, i));

    const getStatusColor = (status: WorkStatus) => {
        switch (status) {
            case 'OFFICE': return "bg-green-500";
            case 'WFH': return "bg-blue-500";
            case 'LEAVE': return "bg-gray-300"; // Changed to gray/white equivalent
            case 'TRAVEL': return "bg-purple-500";
            default: return "bg-gray-200";
        }
    };

    const getStatusLabel = (status: WorkStatus) => {
        switch (status) {
            case 'OFFICE': return "Office";
            case 'WFH': return "Working from Home";
            case 'LEAVE': return "On Leave";
            case 'TRAVEL': return "Traveling";
            default: return "Unknown";
        }
    };

    return (
        <div className="bg-card border rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Team Schedule</h3>
                <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500" /> Office</div>
                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500" /> WFH</div>
                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-purple-500" /> Travel</div>
                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-gray-300" /> Leave</div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <div className="min-w-[600px]">
                    {/* Header Row */}
                    <div className="grid grid-cols-[150px_repeat(7,1fr)] gap-2 mb-4">
                        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider self-end pb-2">Team Member</div>
                        {next7Days.map(date => (
                            <div key={date.toISOString()} className="text-center space-y-1">
                                <div className="text-xs text-muted-foreground">{format(date, 'EEE')}</div>
                                <div className="text-sm font-semibold">{format(date, 'd')}</div>
                            </div>
                        ))}
                    </div>

                    {/* Team Rows */}
                    <div className="space-y-3">
                        {teamStatuses.map(member => (
                            <div key={member.id} className="grid grid-cols-[150px_repeat(7,1fr)] gap-2 items-center hover:bg-muted/50 p-2 rounded-lg transition-colors">
                                <div className="flex items-center gap-2 overflow-hidden">
                                    <div className="w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-bold shrink-0">
                                        {member.avatar}
                                    </div>
                                    <span className="text-sm font-medium truncate">{member.name}</span>
                                </div>

                                {next7Days.map(date => {
                                    const dateKey = format(date, 'yyyy-MM-dd');
                                    const status = member.schedule[dateKey];

                                    return (
                                        <div key={dateKey} className="flex justify-center">
                                            <TooltipProvider>
                                                <Tooltip delayDuration={100}>
                                                    <TooltipTrigger>
                                                        <div className={cn(
                                                            "w-3 h-3 rounded-full transition-all hover:scale-125",
                                                            getStatusColor(status)
                                                        )} />
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>{getStatusLabel(status)}</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
