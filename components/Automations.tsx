
import React from 'react';
import Card from './ui/Card';

const Automations: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-brand-text-headings">Automations</h1>
          <p className="text-lg text-brand-text mt-1">Build workflows to put your content creation on autopilot.</p>
        </div>
        <button className="px-5 py-3 bg-brand-primary text-white font-semibold rounded-lg shadow-md hover:bg-brand-primary/80 transition-all duration-300 transform hover:scale-105 flex-shrink-0">
          Create Automation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AutomationCard 
          title="Clip to TikTok"
          description="Automatically publish high-potential clips to TikTok."
          active={true}
        />
        <AutomationCard 
          title="Tweet When Live"
          description="Send a tweet with a custom message when you start streaming."
          active={true}
        />
        <AutomationCard 
          title="Best-of Weekly Video"
          description="Compile the best clips of the week into a YouTube video."
          active={false}
        />
      </div>

      <Card>
        <h2 className="text-xl font-bold text-brand-text-headings mb-6">Visual Builder</h2>
        <div className="flex flex-col lg:flex-row items-center justify-around space-y-4 lg:space-y-0 lg:space-x-4">
          <Node type="Trigger" text="IF Clip Views > 500" color="bg-blue-500" />
          <div className="text-3xl font-bold text-brand-primary animate-pulse">&rarr;</div>
          <Node type="Action" text="Publish to TikTok" color="bg-brand-secondary" />
           <div className="text-3xl font-bold text-brand-primary animate-pulse">&rarr;</div>
           <Node type="Action" text="Notify on Discord" color="bg-purple-500" />
        </div>
      </Card>
    </div>
  );
};

interface AutomationCardProps {
    title: string;
    description: string;
    active: boolean;
}

const AutomationCard: React.FC<AutomationCardProps> = ({ title, description, active }) => (
    <Card className="flex flex-col">
        <div className="flex-1">
            <h3 className="text-lg font-bold text-brand-text-headings">{title}</h3>
            <p className="mt-2 text-sm text-brand-text">{description}</p>
        </div>
        <div className="flex justify-between items-center mt-4">
            <span className={`text-sm font-bold ${active ? 'text-brand-secondary' : 'text-brand-tertiary'}`}>
                {active ? 'Active' : 'Inactive'}
            </span>
            <label className="inline-flex relative items-center cursor-pointer">
              <input type="checkbox" defaultChecked={active} className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-4 peer-focus:ring-brand-primary/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-primary"></div>
            </label>
        </div>
    </Card>
);

interface NodeProps {
    type: string;
    text: string;
    color: string;
}

const Node: React.FC<NodeProps> = ({ type, text, color }) => (
    <div className="text-center">
        <p className="text-sm font-semibold text-brand-text mb-2">{type}</p>
        <div className={`px-6 py-4 rounded-lg text-white font-bold shadow-lg ${color}`}>
            {text}
        </div>
    </div>
);


export default Automations;
