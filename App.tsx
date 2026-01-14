
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import Streaming from './components/Streaming';
import Clips from './components/Clips';
import Publications from './components/Publications';
import Automations from './components/Automations';
import Analytics from './components/Analytics';
import { Section } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.Dashboard);
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case Section.Dashboard:
        return <Dashboard />;
      case Section.Streaming:
        return <Streaming />;
      case Section.Clips:
        return <Clips />;
      case Section.Publications:
        return <Publications />;
      case Section.Automations:
          return <Automations />;
      case Section.Analytics:
          return <Analytics />;
      default:
        return <div className="text-white">Select a section</div>;
    }
  };

  return (
    <div className="flex h-screen bg-brand-bg text-brand-text">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        isCollapsed={isSidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        <TopBar />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
