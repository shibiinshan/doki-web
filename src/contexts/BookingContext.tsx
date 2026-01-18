import React, { createContext, useContext, useState, useEffect } from 'react';

export type WorkStatus = 'OFFICE' | 'WFH' | 'LEAVE' | 'TRAVEL';

export interface DayStatus {
    date: string; // ISO string YYYY-MM-DD
    status: WorkStatus;
    note?: string;
    deskId?: string;
}

export interface Desk {
    id: string;
    x: number;
    y: number;
    type: 'FLEXIBLE' | 'RESERVED_PERSONAL' | 'RESERVED_TEAM';
    label: string;
}

// Mock Desks Data
export const MOCK_DESKS: Desk[] = [
    ...Array.from({ length: 20 }).map((_, i) => ({
        id: `desk-${i + 1}`,
        x: (i % 5) * 60 + 50,
        y: Math.floor(i / 5) * 60 + 50,
        type: (i < 5 ? 'RESERVED_TEAM' : 'FLEXIBLE') as Desk['type'],
        label: `D${i + 1}`
    }))
];

// Room Types
export type RoomType = 'MEETING' | 'CONFERENCE';

export interface Room {
    id: string;
    name: string;
    capacity: number;
    type: RoomType;
    features: string[];
}

export interface RoomBooking {
    id: string;
    roomId: string;
    date: string; // ISO Date YYYY-MM-DD
    time: string; // HH:mm
    duration: number; // minutes
    purpose: string;
    status: 'CONFIRMED' | 'PENDING' | 'REJECTED';
}

export const MOCK_ROOMS: Room[] = [
    { id: 'm1', name: 'Focus Pod A', capacity: 2, type: 'MEETING', features: ['Screen', 'Whiteboard'] },
    { id: 'm2', name: 'Focus Pod B', capacity: 2, type: 'MEETING', features: ['Screen'] },
    { id: 'm3', name: 'Team Room 1', capacity: 6, type: 'MEETING', features: ['Video Conf', 'Whiteboard'] },
    { id: 'c1', name: 'Boardroom', capacity: 12, type: 'CONFERENCE', features: ['Video Conf', 'Projector', 'Catering'] },
    { id: 'c2', name: 'All Hands', capacity: 30, type: 'CONFERENCE', features: ['Video Conf', 'Stage', 'Audio System'] },
];

interface BookingContextType {
    statuses: Record<string, DayStatus>;
    setDayStatus: (date: Date, status: WorkStatus, note?: string) => void;
    getDayStatus: (date: Date) => DayStatus | undefined;

    // Desk
    bookDesk: (date: Date, deskId: string) => void;
    cancelDeskBooking: (date: Date) => void;
    getDeskBooking: (date: Date, deskId: string) => boolean;
    myBookedDesk: (date: Date) => string | undefined;

    // Room
    roomBookings: RoomBooking[];
    bookRoom: (booking: Omit<RoomBooking, 'id' | 'status'>) => void;
    cancelRoomBooking: (bookingId: string) => void;

    // Team
    teamStatuses: TeamMemberStatus[];
}

export interface TeamMemberStatus {
    id: string;
    name: string;
    avatar: string;
    status: WorkStatus;
    location?: string; // e.g. "Focus Pod A" or "D4"
}

const MOCK_TEAM: TeamMemberStatus[] = [
    { id: 't1', name: "Sarah Chen", avatar: "SC", status: "OFFICE", location: "D4" },
    { id: 't2', name: "Mike Ross", avatar: "MR", status: "WFH" },
    { id: 't3', name: "Jessica P.", avatar: "JP", status: "TRAVEL", location: "NYC" },
    { id: 't4', name: "David Kim", avatar: "DK", status: "OFFICE", location: "Focus Pod A" },
    { id: 't5', name: "Alex T.", avatar: "AT", status: "LEAVE" },
];

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [statuses, setStatuses] = useState<Record<string, DayStatus>>({});
    const [roomBookings, setRoomBookings] = useState<RoomBooking[]>([]);
    const [teamStatuses] = useState<TeamMemberStatus[]>(MOCK_TEAM);

    // Load from local storage on mount
    useEffect(() => {
        const savedStatuses = localStorage.getItem('doki-workweek-statuses');
        if (savedStatuses) setStatuses(JSON.parse(savedStatuses));

        const savedBookings = localStorage.getItem('doki-room-bookings');
        if (savedBookings) setRoomBookings(JSON.parse(savedBookings));
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('doki-workweek-statuses', JSON.stringify(statuses));
    }, [statuses]);

    useEffect(() => {
        localStorage.setItem('doki-room-bookings', JSON.stringify(roomBookings));
    }, [roomBookings]);

    const setDayStatus = (date: Date, status: WorkStatus, note?: string) => {
        const dateKey = date.toISOString().split('T')[0];
        setStatuses(prev => ({
            ...prev,
            [dateKey]: {
                ...prev[dateKey],
                date: dateKey,
                status,
                note,
                deskId: status !== 'OFFICE' ? undefined : prev[dateKey]?.deskId
            }
        }));
    };

    const bookDesk = (date: Date, deskId: string) => {
        const dateKey = date.toISOString().split('T')[0];
        setStatuses(prev => ({
            ...prev,
            [dateKey]: {
                ...prev[dateKey],
                date: dateKey,
                deskId
            }
        }));
    };

    const cancelDeskBooking = (date: Date) => {
        const dateKey = date.toISOString().split('T')[0];
        setStatuses(prev => {
            const newState = { ...prev };
            if (newState[dateKey]) {
                newState[dateKey] = { ...newState[dateKey], deskId: undefined };
            }
            return newState;
        });
    };

    const getDayStatus = (date: Date) => {
        const dateKey = date.toISOString().split('T')[0];
        return statuses[dateKey];
    };

    const myBookedDesk = (date: Date) => {
        return getDayStatus(date)?.deskId;
    };

    const getDeskBooking = (date: Date, deskId: string) => {
        const day = date.getDate();
        const deskNum = parseInt(deskId.split('-')[1]);
        if (myBookedDesk(date) === deskId) return true;
        const isBooked = ((day + deskNum) % 3 === 0);
        return isBooked;
    };

    const bookRoom = (booking: Omit<RoomBooking, 'id' | 'status'>) => {
        const room = MOCK_ROOMS.find(r => r.id === booking.roomId);
        if (!room) return;

        const newBooking: RoomBooking = {
            ...booking,
            id: Math.random().toString(36).substr(2, 9),
            status: room.type === 'CONFERENCE' ? 'PENDING' : 'CONFIRMED'
        };

        setRoomBookings(prev => [...prev, newBooking]);
    };

    const cancelRoomBooking = (bookingId: string) => {
        setRoomBookings(prev => prev.filter(b => b.id !== bookingId));
    };


    return (
        <BookingContext.Provider value={{
            statuses,
            setDayStatus,
            getDayStatus,
            bookDesk,
            cancelDeskBooking,
            getDeskBooking,
            myBookedDesk,
            roomBookings,
            bookRoom,
            cancelRoomBooking,
            teamStatuses
        }}>
            {children}
        </BookingContext.Provider>
    );
};

export const useBooking = () => {
    const context = useContext(BookingContext);
    if (context === undefined) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
};
