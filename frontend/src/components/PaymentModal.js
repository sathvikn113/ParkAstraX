import React, { useEffect } from 'react';
import { useRazorpay } from 'react-razorpay';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { AlertCircle, IndianRupee } from 'lucide-react';
import { toast } from 'sonner';

const PaymentModal = ({ isOpen, onClose, bookingData, onSuccess }) => {
  const { Razorpay } = useRazorpay();

  useEffect(() => {
    if (isOpen && bookingData) {
      handlePayment();
    }
  }, [isOpen, bookingData]);

  const handlePayment = async () => {
    if (!bookingData.order_id) {
      toast.error('Payment order not created');
      return;
    }

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_key',
      amount: bookingData.amount * 100,
      currency: bookingData.currency || 'INR',
      order_id: bookingData.order_id,
      name: 'ParkAstraX',
      description: `Slot ${bookingData.slot_number} - ${bookingData.hours} hour(s)`,
      handler: async (response) => {
        try {
          await onSuccess({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            booking_id: bookingData.booking_id
          });
          toast.success('Payment successful!');
        } catch (error) {
          toast.error('Payment verification failed');
          console.error(error);
        }
      },
      modal: {
        ondismiss: () => {
          toast.error('Payment cancelled');
          onClose();
        }
      },
      theme: {
        color: '#06b6d4'
      }
    };

    const razorpayInstance = new Razorpay(options);
    razorpayInstance.open();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-800 border-slate-700" data-testid="payment-modal">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center">
            <IndianRupee className="w-5 h-5 mr-2 text-cyan-400" />
            Payment
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            Complete your parking slot booking
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {!process.env.REACT_APP_RAZORPAY_KEY_ID && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-yellow-500 font-medium">Demo Mode</p>
                <p className="text-xs text-slate-400 mt-1">
                  Razorpay keys are not configured. Add RAZORPAY_KEY_ID to .env file to enable payments.
                </p>
              </div>
            </div>
          )}
          
          <div className="text-center">
            <p className="text-white">Processing payment...</p>
            <Button 
              onClick={onClose} 
              variant="outline" 
              className="mt-4 border-slate-600 text-white hover:bg-slate-700"
              data-testid="cancel-payment-btn"
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;
