'use client';

import { useState } from 'react';
import SymptomInput from '../components/Health/SymptomInput';
import NotificationBanner from '../components/Common/NotificationBanner';
import { PetProfile, SymptomCheck, HealthRecord } from '../types';
import { analyzeSymptoms } from '../utils/openai';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface HealthProps {
  pets: PetProfile[];
}

export default function Health({ pets }: HealthProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentAssessment, setCurrentAssessment] = useState<SymptomCheck | null>(null);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  const handleAnalyzeSymptoms = async (petId: string, symptoms: string) => {
    const pet = pets.find(p => p.petId === petId);
    if (!pet) return;

    setIsAnalyzing(true);
    setCurrentAssessment(null);

    try {
      const result = await analyzeSymptoms(pet.species, symptoms, pet.age);
      setCurrentAssessment(result);
      
      // Save to health records
      const newRecord: HealthRecord = {
        recordId: Date.now().toString(),
        petId,
        date: new Date().toISOString().split('T')[0],
        symptoms: symptoms.split(',').map(s => s.trim()),
        aiAssessment: result.assessment,
        severity: result.severity
      };
      
      setHealthRecords(prev => [newRecord, ...prev]);
      setNotification('Analysis complete! Review the assessment below.');
    } catch (error) {
      console.error('Symptom analysis failed:', error);
      setNotification('Analysis failed. Please try again later.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'medium': return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'high': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-50 border-green-200';
      case 'medium': return 'bg-yellow-50 border-yellow-200';
      case 'high': return 'bg-red-50 border-red-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary">Pet Health</h2>
      </div>

      {notification && (
        <NotificationBanner
          message={notification}
          variant="info"
          onClose={() => setNotification(null)}
        />
      )}

      {pets.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">🏥</span>
          </div>
          <h3 className="text-xl font-semibold text-primary mb-2">No pets found</h3>
          <p className="text-gray-600">Add a pet first to use the health features</p>
        </div>
      ) : (
        <>
          {/* Symptom Input */}
          <SymptomInput
            pets={pets}
            onAnalyze={handleAnalyzeSymptoms}
            variant="dropdown"
            isAnalyzing={isAnalyzing}
          />

          {/* Current Assessment */}
          {currentAssessment && (
            <div className={`card border-2 ${getSeverityColor(currentAssessment.severity)}`}>
              <div className="flex items-center gap-3 mb-4">
                {getSeverityIcon(currentAssessment.severity)}
                <h3 className="text-lg font-semibold text-primary">Assessment Result</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Analysis</h4>
                  <p className="text-gray-700">{currentAssessment.assessment}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Recommendations</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {currentAssessment.recommendations.map((rec, index) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </div>
                
                {currentAssessment.needsVet && (
                  <div className="bg-red-50 border border-red-200 p-3 rounded-lg">
                    <p className="text-red-800 font-medium">⚠️ Veterinary attention recommended</p>
                  </div>
                )}
                
                <div className="flex justify-between items-center pt-2 text-sm text-gray-600">
                  <span className="capitalize">Severity: {currentAssessment.severity}</span>
                  <span>Cost: $2.00</span>
                </div>
              </div>
            </div>
          )}

          {/* Health Records */}
          {healthRecords.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-primary">Recent Health Records</h3>
              <div className="space-y-3">
                {healthRecords.slice(0, 5).map((record) => {
                  const pet = pets.find(p => p.petId === record.petId);
                  return (
                    <div key={record.recordId} className={`card border ${getSeverityColor(record.severity)}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {getSeverityIcon(record.severity)}
                            <span className="font-medium text-primary">{pet?.name}</span>
                            <span className="text-sm text-gray-500">• {record.date}</span>
                          </div>
                          <p className="text-sm text-gray-700 mb-1">
                            <strong>Symptoms:</strong> {record.symptoms.join(', ')}
                          </p>
                          {record.aiAssessment && (
                            <p className="text-sm text-gray-600">{record.aiAssessment}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Health Tips */}
          <div className="card bg-gradient-to-r from-blue-50 to-purple-50">
            <h3 className="text-lg font-semibold text-primary mb-3">💡 Health Tips</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Regular check-ups help catch issues early</li>
              <li>• Monitor eating and drinking habits daily</li>
              <li>• Keep vaccination records up to date</li>
              <li>• Watch for changes in behavior or energy levels</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
