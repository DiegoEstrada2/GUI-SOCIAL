
import React from 'react';
import Card from './ui/Card';

const mockClips = [
  { id: 1, title: 'Insane 1v4 Clutch!', views: 12345, potential: 'High', thumbnail: 'https://picsum.photos/seed/clip1/400/700' },
  { id: 2, title: 'Funniest moment from stream', views: 8765, potential: 'High', thumbnail: 'https://picsum.photos/seed/clip2/400/700' },
  { id: 3, title: 'New strat discovered', views: 4567, potential: 'Medium', thumbnail: 'https://picsum.photos/seed/clip3/400/700' },
  { id: 4, title: 'Chat was hilarious here', views: 2345, potential: 'Medium', thumbnail: 'https://picsum.photos/seed/clip4/400/700' },
    { id: 5, title: 'Perfect timing!', views: 1102, potential: 'Low', thumbnail: 'https://picsum.photos/seed/clip5/400/700' },
];

const Clips: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-brand-text-headings">Automatic Clips</h1>
          <p className="text-lg text-brand-text mt-1">AI-detected moments from your latest streams, ready to be shared.</p>
        </div>
        <button className="px-5 py-3 bg-brand-primary text-white font-semibold rounded-lg shadow-md hover:bg-brand-primary/80 transition-all duration-300 transform hover:scale-105 flex-shrink-0">
          Add Video
        </button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {mockClips.map(clip => (
          <div key={clip.id} className="group relative aspect-[9/16] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <img src={clip.thumbnail} alt={clip.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-4 text-white">
              <h3 className="font-bold">{clip.title}</h3>
              <p className="text-sm opacity-80">{clip.views.toLocaleString()} views</p>
              <div className={`mt-2 text-xs font-bold px-2 py-1 rounded-full inline-block ${clip.potential === 'High' ? 'bg-brand-secondary' : 'bg-yellow-500'}`}>
                {clip.potential} Viral Potential
              </div>
            </div>
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex flex-col gap-3">
                    <button className="px-4 py-2 bg-brand-primary text-white font-semibold rounded-lg">Publish Now</button>
                    <button className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg">Edit</button>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clips;
