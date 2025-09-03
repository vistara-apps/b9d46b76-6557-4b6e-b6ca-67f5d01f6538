import { PetProfile, ServiceProvider, HealthRecord, FeedingSchedule } from '../types';

export const mockPets: PetProfile[] = [
  {
    petId: '1',
    userId: 'user1',
    name: 'Bella',
    species: 'dog',
    breed: 'Golden Retriever',
    age: 3,
    feedingSchedules: [],
    vetRecords: [],
    avatar: '🐕'
  },
  {
    petId: '2',
    userId: 'user1',
    name: 'Whiskers',
    species: 'cat',
    breed: 'Maine Coon',
    age: 2,
    feedingSchedules: [],
    vetRecords: [],
    avatar: '🐱'
  }
];

export const mockServiceProviders: ServiceProvider[] = [
  {
    providerId: '1',
    name: 'Sarah Johnson',
    rating: 4.9,
    pricePerHour: 25,
    services: ['sitter', 'walker'],
    availability: ['morning', 'afternoon'],
    avatar: '👩‍🦰'
  },
  {
    providerId: '2',
    name: 'Mike Chen',
    rating: 4.8,
    pricePerHour: 30,
    services: ['groomer'],
    availability: ['afternoon', 'evening'],
    avatar: '👨‍🦲'
  },
  {
    providerId: '3',
    name: 'Dr. Emily Wilson',
    rating: 5.0,
    pricePerHour: 75,
    services: ['vet'],
    availability: ['morning'],
    avatar: '👩‍⚕️'
  }
];

export const mockFeedingSchedules: FeedingSchedule[] = [
  {
    scheduleId: '1',
    petId: '1',
    time: '08:00',
    frequency: 'daily',
    lastFed: '2024-01-15T08:00:00Z',
    notificationEnabled: true
  },
  {
    scheduleId: '2',
    petId: '1',
    time: '18:00',
    frequency: 'daily',
    lastFed: '2024-01-15T18:00:00Z',
    notificationEnabled: true
  }
];

export const mockHealthRecords: HealthRecord[] = [
  {
    recordId: '1',
    petId: '1',
    date: '2024-01-10',
    symptoms: ['lethargy', 'loss of appetite'],
    diagnosis: 'Minor stomach upset',
    vetNotes: 'Prescribed bland diet for 3 days',
    aiAssessment: 'Monitor at home, mild concern',
    severity: 'low'
  }
];
