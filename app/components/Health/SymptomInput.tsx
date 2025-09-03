'use client';

import { useState } from 'react';
import { PetProfile } from '../../types';
import { AlertCircle, Send } from 'lucide-react';

interface SymptomInputProps {
  pets: PetProfile[];
  onAnalyze: (petId: string, symptoms: string) => void;
  variant?: 'text' | 'dropdown';
  isAnalyzing?: boolean;
}

export default function SymptomInput({ pets, onAnalyze, variant = 'text', isAnalyzing }: SymptomInputProps) {
  const [selectedPet, setSelectedPet] = useState<string>('');
  const [symptoms, setSymptoms] = useState<string>('');

  const commonSymptoms = [
    'Lethargy', 'Loss of appetite', 'Vomiting', 'Diarrhea', 
    'Coughing', 'Difficulty breathing', 'Limping', 'Excessive drinking',
    'Skin irritation', 'Changes in behavior'
  ];

  const handleSubmit = () => {
    if (selectedPet && symptoms.trim()) {
      onAnalyze(selectedPet, symptoms);
    }
  };

  return (
    <div className="card animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <AlertCircle className="w-5 h-5 text-orange-500" />
        <h3 className="text-lg font-semibold text-primary">Symptom Checker</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Pet
          </label>
          <select
            value={selectedPet}
            onChange={(e) => setSelectedPet(e.target.value)}
            className="input-field"
          >
            <option value="">Choose a pet...</option>
            {pets.map((pet) => (
              <option key={pet.petId} value={pet.petId}>
                {pet.name} ({pet.species})
              </option>
            ))}
          </select>
        </div>
        
        {variant === 'dropdown' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Common Symptoms
            </label>
            <div className="grid grid-cols-2 gap-2">
              {commonSymptoms.map((symptom) => (
                <button
                  key={symptom}
                  onClick={() => {
                    if (symptoms.includes(symptom)) {
                      setSymptoms(symptoms.replace(symptom, '').replace(/,\s*,/g, ',').trim());
                    } else {
                      setSymptoms(prev => prev ? `${prev}, ${symptom}` : symptom);
                    }
                  }}
                  className={`text-xs px-2 py-1 rounded border transition-colors ${
                    symptoms.includes(symptom)
                      ? 'bg-accent text-white border-accent'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-accent'
                  }`}
                >
                  {symptom}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Describe Symptoms
          </label>
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Describe what you've observed about your pet's behavior, appetite, energy levels, etc..."
            className="input-field h-24 resize-none"
          />
        </div>
        
        <button
          onClick={handleSubmit}
          disabled={!selectedPet || !symptoms.trim() || isAnalyzing}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Analyze Symptoms
            </>
          )}
        </button>
      </div>
    </div>
  );
}
