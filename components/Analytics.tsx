
import React from 'react';
import Card from './ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const platformData = [
  { platform: 'Twitch', engagement: 4300, color: '#9146FF' },
  { platform: 'TikTok', engagement: 2400, color: '#FF0050' },
  { platform: 'YouTube', engagement: 3100, color: '#FF0000' },
  { platform: 'Twitter', engagement: 1800, color: '#1DA1F2' },
  { platform: 'Instagram', engagement: 2900, color: '#E1306C' },
];

const Analytics: React.FC = () => {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-black text-brand-text-headings">Intelligent Analytics</h1>
      <p className="text-lg text-brand-text">Insights that matter, not just raw numbers.</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold text-brand-text-headings mb-4">Platform Engagement</h2>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis type="number" stroke="#94A1B2" />
                <YAxis type="category" dataKey="platform" stroke="#94A1B2" width={80} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(13, 13, 16, 0.8)', 
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                  }}
                  cursor={{fill: 'rgba(255,255,255,0.1)'}}
                />
                <Bar dataKey="engagement" fill="#8884d8">
                    {platformData.map((entry, index) => (
                        <rect key={`bar-${index}`} x={0} y={0} width={0} height={0} fill={entry.color} />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        
        <Card className="space-y-4">
            <h2 className="text-xl font-bold text-brand-text-headings">Recommendations</h2>
            <div className="p-4 rounded-lg bg-brand-secondary/10 border border-brand-secondary/30">
                <h3 className="font-bold text-brand-secondary">What's Working</h3>
                <p className="text-sm text-brand-text mt-1">Your "Just Chatting" streams have 25% higher average viewership. Consider starting streams with this category.</p>
            </div>
             <div className="p-4 rounded-lg bg-brand-tertiary/10 border border-brand-tertiary/30">
                <h3 className="font-bold text-brand-tertiary">Opportunities</h3>
                <p className="text-sm text-brand-text mt-1">Your TikTok content is performing well, but you're only posting once a day. Try increasing frequency to 2-3 times.</p>
            </div>
             <div className="p-4 rounded-lg bg-brand-primary/10 border border-brand-primary/30">
                <h3 className="font-bold text-brand-primary">Audience Insight</h3>
                <p className="text-sm text-brand-text mt-1">Your audience is most active on Twitter between 6 PM and 9 PM. This is the best time to announce you're going live.</p>
            </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
