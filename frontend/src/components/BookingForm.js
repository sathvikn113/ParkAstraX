import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Clock, IndianRupee, Car } from 'lucide-react';

const HOURLY_RATE = 50;

const BookingForm = ({ selectedSlot, onSubmit, loading }) => {
  const [hours, setHours] = useState(1);
  const [vehicleNumber, setVehicleNumber] = useState('');

  const amount = hours * HOURLY_RATE;
  const endTime = new Date(Date.now() + hours * 60 * 60 * 1000);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ slot_number: selectedSlot, hours: parseFloat(hours), vehicle_number: vehicleNumber });
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700" data-testid="booking-form">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          <Car className="w-5 h-5 mr-2 text-cyan-400" />
          Booking Details - Slot {selectedSlot}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="vehicle" className="text-white">Vehicle Number</Label>
            <Input
              id="vehicle"
              type="text"
              placeholder="e.g., MH12AB1234"
              value={vehicleNumber}
              onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
              required
              className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
              data-testid="vehicle-number-input"
            />
          </div>

          <div>
            <Label htmlFor="hours" className="text-white flex items-center">
              <Clock className="w-4 h-4 mr-1 text-cyan-400" />
              Parking Duration (Hours)
            </Label>
            <Input
              id="hours"
              type="number"
              min="0.5"
              step="0.5"
              max="24"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              required
              className="bg-slate-900 border-slate-700 text-white"
              data-testid="hours-input"
            />
          </div>

          <div className="bg-slate-900 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Rate per hour</span>
              <span className="text-white font-medium">₹{HOURLY_RATE}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Duration</span>
              <span className="text-white font-medium">{hours} hour{hours != 1 ? 's' : ''}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Estimated end time</span>
              <span className="text-white font-medium">{endTime.toLocaleTimeString()}</span>
            </div>
            <div className="border-t border-slate-700 pt-2 mt-2">
              <div className="flex justify-between items-center">
                <span className="text-white font-semibold">Total Amount</span>
                <span className="text-2xl font-bold text-cyan-400 flex items-center" data-testid="total-amount">
                  <IndianRupee className="w-5 h-5" />
                  {amount}
                </span>
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
            disabled={loading}
            data-testid="proceed-payment-btn"
          >
            {loading ? 'Processing...' : 'Proceed to Payment'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default BookingForm;
