import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import SlotCard from '../components/SlotCard';
import BookingForm from '../components/BookingForm';
import PaymentModal from '../components/PaymentModal';
import { bookingService } from '../services/bookingService';
import { toast } from 'sonner';
import { Loader2, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/button';

const Dashboard = () => {
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [paymentModal, setPaymentModal] = useState({ isOpen: false, data: null });
  const navigate = useNavigate();

  useEffect(() => {
    loadSlots();
  }, []);

  const loadSlots = async () => {
    try {
      const data = await bookingService.getSlots();
      setSlots(data);
    } catch (error) {
      toast.error('Failed to load slots');
    } finally {
      setLoading(false);
    }
  };

  const handleSlotSelect = (slotNumber) => {
    setSelectedSlot(slotNumber);
  };

  const handleBookingSubmit = async (bookingData) => {
    setBookingLoading(true);
    try {
      const booking = await bookingService.createBooking(bookingData);
      
      // Create payment order
      const paymentOrder = await bookingService.createPaymentOrder({
        booking_id: booking.id,
        amount: booking.amount
      });

      setPaymentModal({
        isOpen: true,
        data: {
          order_id: paymentOrder.order_id,
          amount: paymentOrder.amount,
          currency: paymentOrder.currency,
          booking_id: booking.id,
          slot_number: booking.slot_number,
          hours: booking.hours
        }
      });
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  const handlePaymentSuccess = async (paymentData) => {
    try {
      await bookingService.verifyPayment(paymentData);
      toast.success('Booking confirmed successfully!');
      setPaymentModal({ isOpen: false, data: null });
      setSelectedSlot(null);
      loadSlots();
      
      // Navigate to history after 1 second
      setTimeout(() => {
        navigate('/history');
      }, 1000);
    } catch (error) {
      toast.error('Payment verification failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1929] via-[#0f2942] to-[#0A1929] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1929] via-[#0f2942] to-[#0A1929] py-8" data-testid="dashboard-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Select Your Parking Slot</h1>
            <p className="text-slate-400">Choose an available slot to begin your booking</p>
          </div>
          <Button
            onClick={loadSlots}
            variant="outline"
            className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10"
            data-testid="refresh-slots-btn"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Available Slots</CardTitle>
                <CardDescription className="text-slate-400">
                  {slots.filter(s => s.is_available).length} of {slots.length} slots available
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {slots.map((slot) => (
                    <SlotCard
                      key={slot.slot_number}
                      slot={slot}
                      onSelect={handleSlotSelect}
                      selected={selectedSlot === slot.slot_number}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            {selectedSlot ? (
              <BookingForm
                selectedSlot={selectedSlot}
                onSubmit={handleBookingSubmit}
                loading={bookingLoading}
              />
            ) : (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-8 text-center">
                  <div className="text-slate-400">
                    <p className="text-lg">Select a slot to continue</p>
                    <p className="text-sm mt-2">Choose an available parking slot from the grid</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      <PaymentModal
        isOpen={paymentModal.isOpen}
        onClose={() => setPaymentModal({ isOpen: false, data: null })}
        bookingData={paymentModal.data}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default Dashboard;
