import React from "react";
import { useBooking, TeamMemberStatus } from "@/contexts/BookingContext";
import { cn } from "@/lib/utils";
import { Briefcase, Home, Plane, CalendarOff } from "lucide-react";

export const TeamPresence = () => {
    const { teamStatuses } = useBooking();

    const getStatusIcon = (status: TeamMemberStatus['status']) => {
        switch (status) {
            case 'OFFICE': return <Briefcase className="w-4 h-4 text-green-600" />;
            case 'WFH': return <Home className="w-4 h-4 text-blue-600" />;
            case 'LEAVE': return <CalendarOff className="w-4 h-4 text-gray-500" />;
            case 'TRAVEL': return <Plane className="w-4 h-4 text-purple-600" />;
        }
    };

    const getStatusLabel = (member: TeamMemberStatus) => {
        if (member.status === 'OFFICE' && member.location) return `Office - ${member.location}`;
        if (member.status === 'TRAVEL' && member.location) return `Travel - ${member.location}`;
        return member.status;
    };

    return (
        <div className="bg-card border rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Team Today</h3>
                <span className="text-xs text-muted-foreground">{teamStatuses.length} members</span>
            </div>

            <div className="space-y-3">
                {teamStatuses.map(member => (
                    <div key={member.id} className="flex items-center justify-between group">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-secondary-foreground">
                                {member.avatar}
                            </div>
                            <div>
                                <p className="text-sm font-medium leading-none">{member.name}</p>
                                <p className="text-xs text-muted-foreground mt-1">{getStatusLabel(member)}</p>
                            </div>
                        </div>
                        <div className={cn("p-1.5 rounded-full bg-opacity-10",
                            member.status === 'OFFICE' && "bg-green-100",
                            member.status === 'WFH' && "bg-blue-100",
                            member.status === 'LEAVE' && "bg-gray-100",
                            member.status === 'TRAVEL' && "bg-purple-100",
                        )}>
                            {getStatusIcon(member.status)}
                        </div>
                    </div>
                ))}
            </div>

            <div className="pt-2 border-t">
                <button className="text-xs text-primary font-medium hover:underline">View Team Calendar</button>
            </div>
        </div>
    );
};
