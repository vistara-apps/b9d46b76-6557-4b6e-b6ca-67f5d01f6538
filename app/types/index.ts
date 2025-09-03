export interface User {
  userId: string;
  farcasterUser?: string;
  address: string;
  petProfiles: PetProfile[];
}

export interface PetProfile {
  petId: string;
  userId: string;
  name: string;
  species: 'dog' | 'cat' | 'bird' | 'fish' | 'other';
  breed?: string;
  age: number;
  feedingSchedules: FeedingSchedule[];
  vetRecords: HealthRecord[];
  avatar?: string;
}

export interface FeedingSchedule {
  scheduleId: string;
  petId: string;
  time: string;
  frequency: 'daily' | 'twice-daily' | 'custom';
  lastFed?: string;
  notificationEnabled: boolean;
}

export interface ServiceBooking {
  bookingId: string;
  userId: string;
  petId: string;
  serviceType: 'sitter' | 'walker' | 'groomer' | 'vet';
  provider: ServiceProvider;
  dateTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  totalCost: number;
}

export interface ServiceProvider {
  providerId: string;
  name: string;
  rating: number;
  pricePerHour: number;
  services: string[];
  availability: string[];
  avatar?: string;
}

export interface HealthRecord {
  recordId: string;
  petId: string;
  date: string;
  symptoms: string[];
  diagnosis?: string;
  vetNotes?: string;
  aiAssessment?: string;
  severity: 'low' | 'medium' | 'high';
}

export interface SymptomCheck {
  symptoms: string;
  assessment: string;
  severity: 'low' | 'medium' | 'high';
  recommendations: string[];
  needsVet: boolean;
}
