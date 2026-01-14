
import React from 'react';

const TopBar: React.FC = () => {
    const isLive = true;

    return (
        <header className="h-20 flex-shrink-0 flex items-center justify-between px-6 lg:px-8 border-b border-white/10 bg-brand-bg/50 backdrop-blur-lg">
            <div className="flex items-center gap-4">
                <div className={`flex items-center gap-3 px-4 py-2 rounded-full ${isLive ? 'bg-red-500/20 text-red-400' : 'bg-gray-500/20 text-gray-400'}`}>
                    <span className={`h-2 w-2 rounded-full ${isLive ? 'bg-red-500 animate-pulse' : 'bg-gray-500'}`}></span>
                    <span className="font-semibold text-sm tracking-wider">{isLive ? 'LIVE' : 'OFFLINE'}</span>
                </div>
                <div className="hidden md:flex items-center gap-2 text-sm">
                    <span className="font-bold text-brand-text-headings">Platform:</span>
                    <span>Twitch</span>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="px-4 py-2 bg-brand-primary text-white font-semibold rounded-lg shadow-md hover:bg-brand-primary/80 transition-all duration-300 transform hover:scale-105">
                    Quick Action
                </button>
                <div className="w-10 h-10 rounded-full bg-brand-surface border-2 border-brand-primary overflow-hidden">
                    <img src="https://picsum.photos/100" alt="User Profile" className="w-full h-full object-cover" />
                </div>
            </div>
        </header>
    );
};

export default TopBar;
