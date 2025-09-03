'use client';

import { ServiceProvider, ServiceBooking } from '../../types';
import { Star, Clock, DollarSign } from 'lucide-react';

interface ServiceListItemProps {
  provider?: ServiceProvider;
  booking?: ServiceBooking;
  variant: 'available' | 'booked';
  onBook?: (provider: ServiceProvider) => void;
}

export default function ServiceListItem({ provider, booking, variant, onBook }: ServiceListItemProps) {
  if (variant === 'booked' && booking) {
    return (
      <div className="card animate-fade-in">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-xl">
              {booking.provider.avatar || '👤'}
            </div>
            <div>
              <h4 className="font-semibold text-primary">{booking.provider.name}</h4>
              <p className="text-sm text-gray-600 capitalize">{booking.serviceType}</p>
              <p className="text-xs text-gray-500">{new Date(booking.dateTime).toLocaleDateString()}</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${
              booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
              booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {booking.status}
            </div>
            <p className="text-sm text-gray-600 mt-1">${booking.totalCost}</p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'available' && provider) {
    return (
      <div className="card animate-fade-in">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-xl">
              {provider.avatar || '👤'}
            </div>
            <div>
              <h4 className="font-semibold text-primary">{provider.name}</h4>
              <div className="flex items-center gap-1 mb-1">
                <Star className="w-3 h-3 text-yellow-500 fill-current" />
                <span className="text-sm text-gray-600">{provider.rating}</span>
              </div>
              <p className="text-xs text-gray-500">{provider.services.join(', ')}</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="flex items-center gap-1 mb-1">
              <DollarSign className="w-3 h-3 text-green-600" />
              <span className="text-sm font-semibold text-primary">{provider.pricePerHour}/hr</span>
            </div>
            {onBook && (
              <button
                onClick={() => onBook(provider)}
                className="btn-accent text-xs px-3 py-1"
              >
                Book Now
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
