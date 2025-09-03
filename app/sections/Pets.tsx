'use client';

import { useState } from 'react';
import PetProfileCard from '../components/Pets/PetProfileCard';
import AddPetModal from '../components/Modals/AddPetModal';
import ActionFAB from '../components/Common/ActionFAB';
import { PetProfile } from '../types';
import { Plus } from 'lucide-react';

interface PetsProps {
  pets: PetProfile[];
  onAddPet: (pet: Omit<PetProfile, 'petId' | 'userId' | 'feedingSchedules' | 'vetRecords'>) => void;
}

export default function Pets({ pets, onAddPet }: PetsProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleEditPet = (pet: PetProfile) => {
    console.log('Edit pet:', pet);
    // TODO: Implement edit functionality
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary">My Pets</h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Pet
        </button>
      </div>

      {pets.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">🐾</span>
          </div>
          <h3 className="text-xl font-semibold text-primary mb-2">No pets yet</h3>
          <p className="text-gray-600 mb-4">Add your first pet to start managing their care</p>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="btn-accent"
          >
            Add Your First Pet
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <PetProfileCard
              key={pet.petId}
              pet={pet}
              onEdit={handleEditPet}
            />
          ))}
        </div>
      )}

      <AddPetModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={onAddPet}
      />
    </div>
  );
}
