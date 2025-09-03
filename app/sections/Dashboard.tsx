'use client';

import StatsCard from '../components/Dashboard/StatsCard';
import ChartCard from '../components/Dashboard/ChartCard';
import PetProfileCard from '../components/Pets/PetProfileCard';
import { Heart, Calendar, Users, DollarSign, TrendingUp } from 'lucide-react';
import { PetProfile } from '../types';

interface DashboardProps {
  pets: PetProfile[];
}

export default function Dashboard({ pets }: DashboardProps) {
  const feedingData = [
    { name: 'Mon', value: 2 },
    { name: 'Tue', value: 2 },
    { name: 'Wed', value: 2 },
    { name: 'Thu', value: 1 },
    { name: 'Fri', value: 2 },
    { name: 'Sat', value: 2 },
    { name: 'Sun', value: 2 }
  ];

  const reminderData = [
    { name: 'Jan', value: 58 },
    { name: 'Feb', value: 45 },
    { name: 'Mar', value: 62 },
    { name: 'Apr', value: 55 },
    { name: 'May', value: 58 },
    { name: 'Jun', value: 65 }
  ];

  const healthData = [
    { name: 'Q1', value: 5532 },
    { name: 'Q2', value: 6200 },
    { name: 'Q3', value: 5800 },
    { name: 'Q4', value: 6100 }
  ];

  const totalSchedules = pets.reduce((acc, pet) => acc + (pet.feedingSchedules?.length || 0), 0);
  const totalHealthRecords = pets.reduce((acc, pet) => acc + (pet.vetRecords?.length || 0), 0);

  return (
    <div className="space-y-6">
      {/* Main Pet Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card gradient-bg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-primary">🐾 PetPal</h2>
                <p className="text-gray-600">Your pet's wellness, on autopilot</p>
              </div>
              <div className="text-right text-sm text-gray-600">
                <p>Dashboard Grid • Search</p>
                <p>Reminders • Feb 25,24</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <span className="inline-block w-3 h-3 bg-orange-400 rounded-full mr-2"></span>
                <span className="text-sm text-gray-600">Feeding Mechanisms</span>
              </div>
              <div>
                <span className="inline-block w-3 h-3 bg-blue-400 rounded-full mr-2"></span>
                <span className="text-sm text-gray-600">Dietary Goal Blue • Daily • Medicine</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">🔍 New Pet Health</h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Vet Search"
              className="w-full px-3 py-2 bg-gray-50 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Active Pets"
          value={pets.length}
          icon={Heart}
          color="purple"
        />
        <StatsCard
          title="Feeding Schedules"
          value={totalSchedules}
          change="+20%"
          icon={Calendar}
          color="accent"
        />
        <StatsCard
          title="Available Services"
          value={137}
          icon={Users}
          color="green"
        />
        <StatsCard
          title="Health Records"
          value={totalHealthRecords}
          icon={DollarSign}
          color="orange"
        />
      </div>

      {/* Charts and Lists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feeding Schedule Chart */}
        <ChartCard
          title="Feeding Schedule"
          data={feedingData}
          type="bar"
        />
        
        {/* Reminders Chart */}
        <ChartCard
          title="Reminders"
          data={reminderData}
          type="line"
        />
        
        {/* Pet Sitter Info */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-primary">🧑‍🦰 Pet Sitter</h3>
            <span className="text-sm text-gray-500">Perry Pet Sitters</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">🔔 Ledge</span>
              <span>$4.0B/5h</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">🧑‍🦰 Perry/Wolfren</span>
              <span>1.6k • 1.7k</span>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t">
            <h4 className="font-medium text-primary mb-2">Wallet Invite</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center justify-between">
                <span>💰 Tab $ Gestoin</span>
                <span>$10</span>
              </div>
              <div className="flex items-center justify-between">
                <span>🎮 Pause Test</span>
                <span>2.5min</span>
              </div>
              <div className="flex items-center justify-between">
                <span>🎯 FightSchon</span>
                <span>7</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Pet Health"
          data={healthData}
          type="bar"
        />
        
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">🟡</span>
              </div>
              <p className="font-bold text-xl">137</p>
              <p className="text-sm text-gray-600">Dog Service Per 24hr</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">🟢</span>
              </div>
              <p className="font-bold text-xl">648</p>
              <p className="text-sm text-gray-600">Green Pet Activities</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Pets */}
      {pets.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-primary">Your Pets</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pets.slice(0, 3).map((pet) => (
              <PetProfileCard key={pet.petId} pet={pet} variant="compact" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
