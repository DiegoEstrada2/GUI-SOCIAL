
import React from 'react';
import { Section } from '../types';
import DashboardIcon from './icons/DashboardIcon';
import StreamingIcon from './icons/StreamingIcon';
import ClipsIcon from './icons/ClipsIcon';
import PublicationsIcon from './icons/PublicationsIcon';
import AutomationsIcon from './icons/AutomationsIcon';
import AnalyticsIcon from './icons/AnalyticsIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';

interface SidebarProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  isCollapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const navItems = [
  { section: Section.Dashboard, icon: DashboardIcon },
  { section: Section.Streaming, icon: StreamingIcon },
  { section: Section.Clips, icon: ClipsIcon },
  { section: Section.Publications, icon: PublicationsIcon },
  { section: Section.Automations, icon: AutomationsIcon },
  { section: Section.Analytics, icon: AnalyticsIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, isCollapsed, setCollapsed }) => {
  return (
    <aside className={`fixed top-0 left-0 h-full bg-brand-surface/70 backdrop-blur-xl border-r border-white/10 flex flex-col transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className={`flex items-center border-b border-white/10 transition-all duration-300 ${isCollapsed ? 'h-20 justify-center' : 'h-20 px-6'}`}>
        <div className={`font-black text-2xl text-brand-text-headings transition-all duration-300 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>
          OS
        </div>
        <div className={`text-2xl text-brand-primary font-bold transition-all duration-300 ${isCollapsed ? 'opacity-100' : 'opacity-0 w-0 absolute'}`}>
          C
        </div>
      </div>
      <nav className="flex-1 px-3 py-6 space-y-2">
        {navItems.map((item) => (
          <NavItem
            key={item.section}
            Icon={item.icon}
            section={item.section}
            isActive={activeSection === item.section}
            onClick={() => setActiveSection(item.section)}
            isCollapsed={isCollapsed}
          />
        ))}
      </nav>
      <div className="border-t border-white/10 p-3">
         <button 
           onClick={() => setCollapsed(!isCollapsed)} 
           className="w-full flex items-center justify-center p-3 rounded-lg text-brand-text hover:bg-brand-primary/20 hover:text-white transition-all duration-300"
          >
            <ChevronLeftIcon className={`transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`}/>
          </button>
      </div>
    </aside>
  );
};

interface NavItemProps {
  Icon: React.ElementType;
  section: Section;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ Icon, section, isActive, onClick, isCollapsed }) => {
  return (
    <div className="relative group">
      <button
        onClick={onClick}
        className={`w-full flex items-center p-4 rounded-lg transition-all duration-300 ${isActive ? 'bg-brand-primary text-white shadow-lg' : 'text-brand-text hover:bg-white/5 hover:text-brand-text-headings'}`}
      >
        <Icon className="h-6 w-6" />
        <span className={`ml-4 font-semibold transition-all duration-300 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>{section}</span>
      </button>
      {isCollapsed && (
         <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-1.5 bg-brand-surface text-brand-text-headings text-sm rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          {section}
        </div>
      )}
    </div>
  );
};


export default Sidebar;
