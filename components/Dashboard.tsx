
import React from 'react';
import Card from './ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', views: 4000 },
  { name: 'Tue', views: 3000 },
  { name: 'Wed', views: 2000 },
  { name: 'Thu', views: 2780 },
  { name: 'Fri', views: 1890 },
  { name: 'Sat', views: 2390 },
  { name: 'Sun', views: 3490 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-black text-brand-text-headings">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Live Viewers" value="1,284" change="+12%" isPositive={true} />
        <MetricCard title="Clips Generated" value="32" change="+5" isPositive={true} />
        <MetricCard title="Scheduled Posts" value="8" />
        <MetricCard title="Followers" value="25.4k" change="-50" isPositive={false} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h2 className="text-xl font-bold text-brand-text-headings mb-4">Content Performance</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7F5AF0" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#7F5AF0" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis dataKey="name" stroke="#94A1B2" />
                <YAxis stroke="#94A1B2" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(13, 13, 16, 0.8)', 
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                  }}
                  itemStyle={{ color: '#FFFFFE' }}
                  labelStyle={{ color: '#94A1B2' }}
                />
                <Area type="monotone" dataKey="views" stroke="#7F5AF0" strokeWidth={2} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </responsiveContainer>
          </div>
        </Card>
        
        <Card>
            <h2 className="text-xl font-bold text-brand-text-headings mb-4">Quick Insights</h2>
            <div className="space-y-4">
                <div className="p-4 rounded-lg bg-brand-secondary/10 border border-brand-secondary/30">
                    <p className="font-semibold text-brand-secondary">"Your latest clip has high viral potential!"</p>
                    <p className="text-sm text-brand-text mt-1">Consider posting to TikTok & Shorts.</p>
                </div>
                <div className="p-4 rounded-lg bg-brand-primary/10 border border-brand-primary/30">
                    <p className="font-semibold text-brand-primary">Engagement is highest around 8 PM.</p>
                    <p className="text-sm text-brand-text mt-1">Schedule your next post for this time.</p>
                </div>
            </div>
        </Card>
      </div>
    </div>
  );
};

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  isPositive?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, isPositive }) => (
  <Card>
    <p className="text-brand-text text-sm font-medium">{title}</p>
    <p className="text-4xl font-bold text-brand-text-headings mt-2">{value}</p>
    {change && (
      <p className={`text-sm font-semibold mt-2 ${isPositive ? 'text-brand-secondary' : 'text-brand-tertiary'}`}>
        {change}
      </p>
    )}
  </Card>
);

export default Dashboard;
