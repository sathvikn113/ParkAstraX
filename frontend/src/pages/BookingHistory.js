import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { bookingService } from '../services/bookingService';
import { toast } from 'sonner';
import { Loader2, Calendar, Clock, Car, IndianRupee, X } from 'lucide-react';
import { format } from 'date-fns';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const data = await bookingService.getMyBookings();
      setBookings(data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await bookingService.cancelBooking(bookingId);
      toast.success('Booking cancelled successfully');
      loadBookings();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to cancel booking');
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { label: 'Pending', className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
      confirmed: { label: 'Confirmed', className: 'bg-green-500/20 text-green-400 border-green-500/30' },
      completed: { label: 'Completed', className: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
      cancelled: { label: 'Cancelled', className: 'bg-red-500/20 text-red-400 border-red-500/30' },
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <Badge className={`${config.className} border`} data-testid={`booking-status-${status}`}>
        {config.label}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1929] via-[#0f2942] to-[#0A1929] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1929] via-[#0f2942] to-[#0A1929] py-8" data-testid="booking-history-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Booking History</h1>
          <p className="text-slate-400">View and manage your parking bookings</p>
        </div>

        {bookings.length === 0 ? (
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-12 text-center">
              <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-xl text-slate-400 mb-2">No bookings yet</p>
              <p className="text-slate-500">Start by booking a parking slot from the dashboard</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking.id} className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-colors" data-testid={`booking-card-${booking.id}`}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <CardTitle className="text-white flex items-center">
                        <Car className="w-5 h-5 mr-2 text-cyan-400" />
                        Slot {booking.slot_number} - {booking.vehicle_number}
                      </CardTitle>
                      <div className="flex items-center text-sm text-slate-400">
                        <Calendar className="w-4 h-4 mr-1" />
                        {format(new Date(booking.created_at), 'PPp')}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(booking.status)}
                      {booking.status === 'confirmed' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCancelBooking(booking.id)}
                          className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                          data-testid={`cancel-booking-${booking.id}`}
                        >
                          <X className="w-4 h-4 mr-1" />
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-slate-400">Duration</p>
                      <p className="text-sm text-white font-medium flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-cyan-400" />
                        {booking.hours} hour{booking.hours !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-slate-400">Amount</p>
                      <p className="text-sm text-white font-medium flex items-center">
                        <IndianRupee className="w-4 h-4 mr-1 text-cyan-400" />
                        {booking.amount}
                      </p>
                    </div>
                    {booking.start_time && (
                      <div className="space-y-1">
                        <p className="text-xs text-slate-400">Start Time</p>
                        <p className="text-sm text-white font-medium">
                          {format(new Date(booking.start_time), 'p')}
                        </p>
                      </div>
                    )}
                    {booking.end_time && (
                      <div className="space-y-1">
                        <p className="text-xs text-slate-400">End Time</p>
                        <p className="text-sm text-white font-medium">
                          {format(new Date(booking.end_time), 'p')}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingHistory;
