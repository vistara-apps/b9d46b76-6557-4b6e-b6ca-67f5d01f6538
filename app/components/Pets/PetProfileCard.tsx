'use client';

import { PetProfile } from '../../types';
import { Edit2, Calendar, Heart } from 'lucide-react';

interface PetProfileCardProps {
  pet: PetProfile;
  variant?: 'default' | 'compact';
  onEdit?: (pet: PetProfile) => void;
}

export default function PetProfileCard({ pet, variant = 'default', onEdit }: PetProfileCardProps) {
  if (variant === 'compact') {
    return (
      <div className="card flex items-center gap-3 animate-fade-in">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-2xl">
          {pet.avatar || '🐾'}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-primary">{pet.name}</h4>
          <p className="text-sm text-gray-600 capitalize">{pet.species} • {pet.age} years</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-3xl">
            {pet.avatar || '🐾'}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-primary">{pet.name}</h3>
            <p className="text-gray-600 capitalize">{pet.species} • {pet.breed}</p>
            <p className="text-sm text-gray-500">{pet.age} years old</p>
          </div>
        </div>
        
        {onEdit && (
          <button
            onClick={() => onEdit(pet)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Edit2 className="w-4 h-4 text-gray-600" />
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-accent" />
          <span className="text-sm text-gray-600">
            {pet.feedingSchedules?.length || 0} schedules
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-red-500" />
          <span className="text-sm text-gray-600">
            {pet.vetRecords?.length || 0} health records
          </span>
        </div>
      </div>
    </div>
  );
}
