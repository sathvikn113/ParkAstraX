import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Car, CheckCircle } from 'lucide-react';

const SlotCard = ({ slot, onSelect, selected }) => {
  return (
    <Card 
      className={`cursor-pointer transition-all duration-300 ${
        selected 
          ? 'ring-2 ring-cyan-500 bg-cyan-500/10 border-cyan-500' 
          : slot.is_available 
          ? 'hover:ring-2 hover:ring-cyan-400 hover:scale-105 bg-slate-800/50 border-slate-700' 
          : 'opacity-50 bg-slate-900/50 border-red-500/30'
      }`}
      onClick={() => slot.is_available && onSelect(slot.slot_number)}
      data-testid={`slot-card-${slot.slot_number}`}
    >
      <CardContent className="p-6 flex flex-col items-center justify-center space-y-3">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
          slot.is_available ? 'bg-cyan-500/20' : 'bg-red-500/20'
        }`}>
          {slot.is_available ? (
            <Car className="w-8 h-8 text-cyan-400" />
          ) : (
            <Car className="w-8 h-8 text-red-400" />
          )}
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-white">Slot {slot.slot_number}</h3>
          <p className={`text-sm ${
            slot.is_available ? 'text-green-400' : 'text-red-400'
          }`}>
            {slot.is_available ? 'Available' : 'Occupied'}
          </p>
        </div>
        {selected && (
          <CheckCircle className="w-6 h-6 text-cyan-400" data-testid={`slot-selected-${slot.slot_number}`} />
        )}
      </CardContent>
    </Card>
  );
};

export default SlotCard;
