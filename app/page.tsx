'use client';

import { useState } from 'react';
import Dashboard from './sections/Dashboard';
import Health from './sections/Health';
import Pets from './sections/Pets';
import Services from './sections/Services';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';

export default function Home() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'pets':
        return <Pets />;
      case 'health':
        return <Health />;
      case 'services':
        return <Services />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-bg">
      <Header />
      <div className="flex flex-1">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <div className="flex-1 p-4 md:p-6 max-w-[1200px] mx-auto w-full">
          {renderSection()}
        </div>
      </div>
    </main>
  );
}

