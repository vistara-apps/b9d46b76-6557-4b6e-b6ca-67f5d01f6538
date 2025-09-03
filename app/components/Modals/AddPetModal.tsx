'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { PetProfile } from '../../types';

interface AddPetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (pet: Omit<PetProfile, 'petId' | 'userId' | 'feedingSchedules' | 'vetRecords'>) => void;
}

export default function AddPetModal({ isOpen, onClose, onSave }: AddPetModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    species: 'dog' as const,
    breed: '',
    age: 1,
    avatar: '🐕'
  });

  const speciesOptions = [
    { value: 'dog', label: 'Dog', emoji: '🐕' },
    { value: 'cat', label: 'Cat', emoji: '🐱' },
    { value: 'bird', label: 'Bird', emoji: '🐦' },
    { value: 'fish', label: 'Fish', emoji: '🐠' },
    { value: 'other', label: 'Other', emoji: '🐾' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ name: '', species: 'dog', breed: '', age: 1, avatar: '🐕' });
    onClose();
  };

  const handleSpeciesChange = (species: any) => {
    const option = speciesOptions.find(opt => opt.value === species);
    setFormData(prev => ({
      ...prev,
      species,
      avatar: option?.emoji || '🐾'
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md mx-4 animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-primary">Add New Pet</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pet Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="input-field"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Species
            </label>
            <select
              value={formData.species}
              onChange={(e) => handleSpeciesChange(e.target.value)}
              className="input-field"
            >
              {speciesOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.emoji} {option.label}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Breed (Optional)
            </label>
            <input
              type="text"
              value={formData.breed}
              onChange={(e) => setFormData(prev => ({ ...prev, breed: e.target.value }))}
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Age (Years)
            </label>
            <input
              type="number"
              min="1"
              value={formData.age}
              onChange={(e) => setFormData(prev => ({ ...prev, age: parseInt(e.target.value) }))}
              className="input-field"
              required
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              Add Pet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
