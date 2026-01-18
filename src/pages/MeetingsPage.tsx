import React, { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AppLayout } from "@/components/layout/AppLayout";
import { useBooking, RoomBooking } from "@/contexts/BookingContext";
import { RoomList } from "@/components/booking/RoomList";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, XCircle } from "lucide-react";
import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

const MeetingsPage = () => {
  const { roomBookings, cancelRoomBooking } = useBooking();
  const [activeTab, setActiveTab] = useState<'book' | 'my-bookings'>('book');

  const BookingCard = ({ booking }: { booking: RoomBooking }) => {
    const statusColor = {
      CONFIRMED: "text-primary bg-primary/5 border-primary/20",
      PENDING: "text-amber-500 bg-amber-500/5 border-amber-500/20",
      REJECTED: "text-red-500 bg-red-500/5 border-red-500/20"
    };

    return (
      <div className="p-3.5 rounded-2xl border border-border/10 glass-effect flex items-start justify-between group transition-all hover:border-primary/20">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className={cn("text-[9px] font-black px-2 py-0.5 rounded-lg border uppercase tracking-[0.1em]", statusColor[booking.status])}>
              {booking.status}
            </span>
            <h3 className="text-sm font-bold text-foreground tracking-tight">{booking.purpose}</h3>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>Room {booking.roomId}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              <span>{format(parseISO(booking.date), "MMM d, yyyy")}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span>{booking.time} • {booking.duration}m</span>
            </div>
          </div>
        </div>

        {booking.status !== 'REJECTED' && (
          <Button
            variant="ghost"
            size="sm"
            className="text-red-500/70 hover:text-red-500 hover:bg-red-500/5 h-8 px-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all font-black text-[10px] uppercase tracking-widest"
            onClick={() => cancelRoomBooking(booking.id)}
          >
            <XCircle className="w-3.5 h-3.5 mr-1.5" />
            Dismiss
          </Button>
        )}
      </div>
    );
  };

  return (
    <AppLayout>
      <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
        {/* Immersive Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[5%] right-[20%] w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full animate-soft-pulse" />
          <div className="absolute bottom-[20%] left-[10%] w-[450px] h-[450px] bg-primary/3 blur-[100px] rounded-full animate-slow-drift" />
        </div>

        <div className="relative z-10 p-4 sm:p-5 lg:p-6 max-w-5xl mx-auto space-y-4">
          <PageHeader
            title="Workspaces"
            description="Secure focus or sync zones"
          >
            <div className="flex bg-muted/50 backdrop-blur-md p-1 rounded-xl border border-border/10">
              <button
                onClick={() => setActiveTab('book')}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all",
                  activeTab === 'book' ? "bg-white dark:bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                Reservation
              </button>
              <button
                onClick={() => setActiveTab('my-bookings')}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all",
                  activeTab === 'my-bookings' ? "bg-white dark:bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                Vault
              </button>
            </div>
          </PageHeader>

          {activeTab === 'book' && <RoomList />}

          {activeTab === 'my-bookings' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 px-1">
                <div className="w-7 h-7 rounded-lg bg-primary/5 flex items-center justify-center">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                </div>
                <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Active Bookings</h3>
              </div>

              {roomBookings.length === 0 ? (
                <DokiCard variant="glass" hover={false} className="py-12 border-dashed border-border/20 text-center">
                  <Calendar className="w-10 h-10 mx-auto mb-3 opacity-20 text-primary" />
                  <p className="text-sm font-bold text-foreground">No active reservations</p>
                  <p className="text-xs text-muted-foreground mt-1">Ready for a new workspace?</p>
                  <Button variant="link" onClick={() => setActiveTab('book')} className="text-primary font-black text-xs uppercase tracking-widest mt-2">
                    Browse Rooms
                  </Button>
                </DokiCard>
              ) : (
                <div className="space-y-2.5">
                  {roomBookings.map(booking => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default MeetingsPage;
