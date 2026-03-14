import { useNavigate } from 'react-router-dom';
import { Search, Bell, MapPin } from 'lucide-react';
import Card from '../components/Card';
import Navbar from '../components/Navbar';

const categories = [
  { id: 1, name: 'Mountain', icon: '⛰️' },
  { id: 2, name: 'Beach', icon: '🏖️' },
  { id: 3, name: 'Forest', icon: '🌲' },
  { id: 4, name: 'City', icon: '🏙️' },
];

const featuredDestinations = [
  {
    id: 1,
    title: 'Mount Fuji',
    subtitle: 'Tokyo, Japan',
    price: '$120/day',
    image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Andaman Beach',
    subtitle: 'Phuket, Thailand',
    price: '$90/day',
    image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=800&auto=format&fit=crop',
  },
];

const popularDestinations = [
  {
    id: 3,
    title: 'Santorini',
    subtitle: 'Greece',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Machu Picchu',
    subtitle: 'Peru',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=400&auto=format&fit=crop',
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="pb-24 bg-gray-50 min-h-full">
      {/* Header section */}
      <div className="pt-12 px-6 pb-6 bg-white rounded-b-[40px] shadow-sm relative z-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1 flex items-center gap-1">
              <MapPin size={14} className="text-indigo-500" /> Current Location
            </p>
            <h1 className="text-2xl font-bold text-gray-900 leading-tight">
              Bali, Indonesia <span className="text-indigo-600">▾</span>
            </h1>
          </div>
          <button className="relative w-12 h-12 bg-white border border-gray-100 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
            <Bell className="text-gray-700" size={20} />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>

        {/* Search bar */}
        <div className="relative flex items-center w-full">
          <div className="absolute left-4 z-10 text-gray-400">
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Search destination..." 
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:bg-white transition-all shadow-inner-sm"
          />
        </div>
      </div>

      <div className="px-6 py-8">
        {/* Categories */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-gray-900">Categories</h2>
          <button className="text-indigo-600 text-sm font-semibold hover:text-indigo-700">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6">
          {categories.map((cat, idx) => (
            <button 
              key={cat.id}
              className={`flex flex-col items-center justify-center min-w-[80px] h-[90px] rounded-[24px] shrink-0 transition-all ${
                idx === 0 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                  : 'bg-white text-gray-700 border border-gray-100 hover:border-indigo-100 hover:shadow-md'
              }`}
            >
              <span className="text-2xl mb-1">{cat.icon}</span>
              <span className={`text-xs font-semibold ${idx === 0 ? 'text-white' : 'text-gray-700'}`}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>

        {/* Featured */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">Featured</h2>
            <button className="text-indigo-600 text-sm font-semibold hover:text-indigo-700">See All</button>
          </div>
          <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
            {featuredDestinations.map((dest) => (
              <div key={dest.id} className="min-w-[260px] shrink-0 snap-center">
                <Card 
                  {...dest} 
                  onClick={() => navigate(`/details`)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Popular */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Popular Destination</h2>
          <div className="flex flex-col gap-4">
            {popularDestinations.map((dest) => (
              <div 
                key={dest.id} 
                onClick={() => navigate(`/details`)}
                className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <img 
                  src={dest.image} 
                  alt={dest.title} 
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 leading-tight">{dest.title}</h3>
                  <p className="text-gray-500 text-sm mt-0.5">{dest.subtitle}</p>
                </div>
                <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg">
                  <span className="text-orange-400 text-sm">★</span>
                  <span className="text-sm font-semibold">{dest.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Navbar />
    </div>
  );
}
