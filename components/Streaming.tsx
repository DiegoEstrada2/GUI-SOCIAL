
import React, { useState } from 'react';
import Card from './ui/Card';

const scenes = ['Starting Soon', 'Just Chatting', 'Gaming', 'Be Right Back', 'Ending Stream'];
const sources = [
    { name: 'Main Camera', active: true },
    { name: 'Game Capture', active: true },
    { name: 'Alerts', active: true },
    { name: 'Microphone', active: true },
    { name: 'Desktop Audio', active: false },
];

const Streaming: React.FC = () => {
    const [activeScene, setActiveScene] = useState('Just Chatting');

    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-black text-brand-text-headings">Streaming Control</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 space-y-4">
                    <h2 className="text-xl font-bold text-brand-text-headings">Scenes</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {scenes.map(scene => (
                            <button
                                key={scene}
                                onClick={() => setActiveScene(scene)}
                                className={`p-4 rounded-lg text-white font-semibold text-center transition-all duration-300 transform hover:-translate-y-1 ${activeScene === scene ? 'bg-brand-primary shadow-lg' : 'bg-white/10 hover:bg-white/20'}`}
                            >
                                {scene}
                            </button>
                        ))}
                    </div>
                </Card>
                <Card className="space-y-4">
                    <h2 className="text-xl font-bold text-brand-text-headings">Connections</h2>
                     <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-white/5 rounded-md">
                            <span className="font-semibold text-brand-text-headings">OBS</span>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-brand-secondary">Connected</span>
                                <div className="w-3 h-3 rounded-full bg-brand-secondary animate-pulse"></div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white/5 rounded-md">
                             <span className="font-semibold text-brand-text-headings">Twitch</span>
                             <button className="text-sm px-3 py-1 bg-brand-primary/80 hover:bg-brand-primary text-white rounded-md transition-colors">
                                Connect
                             </button>
                        </div>
                    </div>
                </Card>
            </div>
            <Card>
                <h2 className="text-xl font-bold text-brand-text-headings mb-4">Sources</h2>
                <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {sources.map(source => (
                         <li key={source.name} className="flex items-center justify-between p-3 bg-white/5 rounded-md">
                            <span className="text-brand-text-headings text-sm">{source.name}</span>
                            <div className={`w-3 h-3 rounded-full ${source.active ? 'bg-brand-secondary' : 'bg-brand-tertiary'}`}></div>
                         </li>
                    ))}
                </ul>
            </Card>
             <Card>
                <h2 className="text-xl font-bold text-brand-text-headings mb-4">Stream Deck</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <StreamDeckButton label="Create Clip" color="bg-brand-primary" className="md:col-span-2 text-xl" />
                    <StreamDeckButton label="Mute Mic" color="bg-yellow-500" />
                    <StreamDeckButton label="Screenshot" color="bg-green-500" />
                    <StreamDeckButton label="End Stream" color="bg-red-500" />
                </div>
            </Card>
        </div>
    );
};


interface StreamDeckButtonProps {
    label: string;
    color: string;
    className?: string;
}

const StreamDeckButton: React.FC<StreamDeckButtonProps> = ({ label, color, className = '' }) => (
    <button className={`p-6 rounded-2xl font-bold text-white shadow-lg text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 ${color} ${className}`}>
        {label}
    </button>
)

export default Streaming;
