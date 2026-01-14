
import React from 'react';
import Card from './ui/Card';

const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const scheduledPosts = {
  '3': [{ platform: 'TikTok', title: 'New Clip: Funny Moment' }],
  '5': [{ platform: 'YouTube', title: 'Weekly Recap Video' }, { platform: 'Twitter', title: 'Going live soon!' }],
  '6': [{ platform: 'Instagram', title: 'Best moments reel' }],
};

const Publications: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-brand-text-headings">Publications Calendar</h1>
          <p className="text-lg text-brand-text mt-1">Drag, drop, and schedule your content across all platforms.</p>
        </div>
        <button className="px-5 py-3 bg-brand-primary text-white font-semibold rounded-lg shadow-md hover:bg-brand-primary/80 transition-all duration-300 transform hover:scale-105 flex-shrink-0">
          Schedule New Post
        </button>
      </div>
      
      <Card>
        <div className="grid grid-cols-7 text-center font-bold text-brand-text-headings border-b border-white/10 pb-4">
          {daysOfWeek.map(day => <div key={day}>{day}</div>)}
        </div>
        <div className="grid grid-cols-7 h-[600px]">
          {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
            <div key={day} className="border border-white/10 p-2 flex flex-col group hover:bg-white/5 transition-colors duration-200">
              <span className="font-semibold text-brand-text-headings">{day}</span>
              <div className="flex-1 mt-2 space-y-2 overflow-y-auto">
                 {scheduledPosts[day]?.map((post, index) => (
                    <div key={index} className={`p-2 rounded-md text-xs text-white ${post.platform === 'TikTok' ? 'bg-red-500' : post.platform === 'YouTube' ? 'bg-blue-500' : post.platform === 'Twitter' ? 'bg-sky-400' : 'bg-purple-500'}`}>
                        <p className="font-bold">{post.platform}</p>
                        <p>{post.title}</p>
                    </div>
                 ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Publications;
