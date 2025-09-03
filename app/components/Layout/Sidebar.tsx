'use client';

import { useState } from 'react';
import { 
  Home, 
  User, 
  Bell, 
  Calendar, 
  Stethoscope, 
  Users, 
  CreditCard,
  Heart,
  PawPrint
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'pets', label: 'My Pets', icon: Heart },
    { id: 'schedules', label: 'Schedules', icon: Calendar },
    { id: 'reminders', label: 'Reminders', icon: Bell },
    { id: 'services', label: 'Services', icon: Users },
    { id: 'health', label: 'Health', icon: Stethoscope },
    { id: 'bookings', label: 'Bookings', icon: PawPrint },
    { id: 'payments', label: 'Payments', icon: CreditCard },
  ];

  return (
    <div className="w-64 bg-surface shadow-card rounded-lg p-4 h-fit">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <PawPrint className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-primary">PetPal</h1>
        </div>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-all duration-200 ${
                activeSection === item.id
                  ? 'bg-accent text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
