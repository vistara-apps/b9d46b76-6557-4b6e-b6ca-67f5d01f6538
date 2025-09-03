'use client';

import { useState } from 'react';
import ServiceListItem from '../components/Services/ServiceListItem';
import { ServiceProvider, ServiceBooking, PetProfile } from '../types';
import { mockServiceProviders } from '../utils/mockData';
import { Search, Filter } from 'lucide-react';

interface ServicesProps {
  pets: PetProfile[];
}

export default function Services({ pets }: ServicesProps) {
  const [providers] = useState<ServiceProvider[]>(mockServiceProviders);
  const [bookings, setBookings] = useState<ServiceBooking[]>([]);
  const [selectedService, setSelectedService] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const serviceTypes = [
    { value: 'all', label: 'All Services' },
    { value: 'sitter', label: 'Pet Sitting' },
    { value: 'walker', label: 'Dog Walking' },
    { value: 'groomer', label: 'Grooming' },
    { value: 'vet', label: 'Veterinary' }
  ];

  const filteredProviders = providers.filter(provider => {
    const matchesService = selectedService === 'all' || provider.services.includes(selectedService);
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesService && matchesSearch;
  });

  const handleBookService = (provider: ServiceProvider) => {
    if (pets.length === 0) {
      alert('Please add a pet first to book services');
      return;
    }

    // Simple booking simulation
    const newBooking: ServiceBooking = {
      bookingId: Date.now().toString(),
      userId: 'user1',
      petId: pets[0].petId,
      serviceType: provider.services[0] as any,
      provider,
      dateTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
      status: 'pending',
      paymentStatus: 'pending',
      totalCost: provider.pricePerHour * 2 // 2 hours
    };

    setBookings(prev => [newBooking, ...prev]);
    alert(`Booking request sent to ${provider.name}! Total cost: $${newBooking.totalCost}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary">Pet Services</h2>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search providers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-600" />
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          >
            {serviceTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Recent Bookings */}
      {bookings.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-primary">Recent Bookings</h3>
          <div className="space-y-3">
            {bookings.slice(0, 3).map((booking) => (
              <ServiceListItem
                key={booking.bookingId}
                booking={booking}
                variant="booked"
              />
            ))}
          </div>
        </div>
      )}

      {/* Available Providers */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-primary">
          Available Providers ({filteredProviders.length})
        </h3>
        
        {filteredProviders.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔍</span>
            </div>
            <p className="text-gray-600">No providers found matching your criteria</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProviders.map((provider) => (
              <ServiceListItem
                key={provider.providerId}
                provider={provider}
                variant="available"
                onBook={handleBookService}
              />
            ))}
          </div>
        )}
      </div>

      {/* Service Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {serviceTypes.slice(1).map((service) => (
          <button
            key={service.value}
            onClick={() => setSelectedService(service.value)}
            className={`card text-center hover:shadow-lg transition-all duration-200 ${
              selectedService === service.value ? 'ring-2 ring-accent' : ''
            }`}
          >
            <div className="text-2xl mb-2">
              {service.value === 'sitter' && '🏠'}
              {service.value === 'walker' && '🚶'}
              {service.value === 'groomer' && '✂️'}
              {service.value === 'vet' && '🏥'}
            </div>
            <p className="font-medium text-primary">{service.label}</p>
          </button>
        ))}
      </div>

      {/* Payment Info */}
      <div className="card bg-gradient-to-r from-green-50 to-blue-50">
        <h4 className="font-semibold text-primary mb-2">💰 Payment Information</h4>
        <p className="text-sm text-gray-700 mb-2">All payments are processed securely on Base using USDC</p>
        <div className="text-xs text-gray-600">
          • Booking fee: $5-10 per service<br/>
          • Service rates vary by provider<br/>
          • Payments held until service completion
        </div>
      </div>
    </div>
  );
}
