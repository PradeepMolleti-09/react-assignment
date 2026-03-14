import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Heart, Star, MapPin, Clock } from 'lucide-react';
import Button from '../components/Button';

export default function Details() {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-full pb-28 relative">
      {/* Hero Image Section */}
      <div className="relative h-[400px] w-full">
        <img 
          src="https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=800&auto=format&fit=crop" 
          alt="Mount Fuji" 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black/50 to-transparent"></div>
        
        {/* Top Navigation */}
        <div className="absolute top-12 inset-x-0 px-6 flex justify-between items-center z-10">
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white hover:bg-white/30 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white hover:bg-white/30 hover:text-red-400 transition-colors">
            <Heart size={22} />
          </button>
        </div>

        {/* Floating Info Card */}
        <div className="absolute -bottom-8 left-6 right-6 bg-white rounded-[32px] p-6 shadow-xl z-20">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 leading-tight">Mount Fuji</h1>
              <p className="text-gray-500 font-medium flex items-center gap-1 mt-1">
                <MapPin size={16} className="text-indigo-500" /> Tokyo, Japan
              </p>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-2xl font-bold text-indigo-600">$120</p>
              <p className="text-gray-400 text-xs">/Person</p>
            </div>
          </div>
          
          <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-1.5">
              <Star size={18} fill="#fbbf24" className="text-amber-400" />
              <span className="font-bold text-gray-900">4.8</span>
              <span className="text-gray-400 text-sm">(3.2k reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-6 pt-16">
        <h2 className="text-xl font-bold text-gray-900 mb-3">About Destination</h2>
        <p className="text-gray-500 leading-relaxed text-[15px]">
          Mount Fuji is the highest mountain in Japan, standing at 3,776 meters. It is considered one of Japan's three holy mountains and has been a pilgrimage site for centuries. The perfect volcanic cone shape makes it highly recognized worldwide. <span className="text-indigo-600 font-medium cursor-pointer">Read more</span>
        </p>

        <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Facilities</h2>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2">
          {['1 Bed', 'Dinner', 'Hot Tub', 'AC', 'Wifi'].map((facility, idx) => (
            <div key={idx} className="flex items-center justify-center px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl shrink-0">
              <span className="font-medium text-gray-700 text-sm">{facility}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="fixed bottom-0 w-full max-w-[375px] bg-white border-t border-gray-100 p-5 rounded-b-[32px] z-30 pb-8 flex items-center justify-between shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col">
          <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Total Price</span>
          <span className="text-2xl font-bold text-gray-900">$360</span>
        </div>
        <Button size="lg" className="w-[180px]">Book Now</Button>
      </div>
    </div>
  );
}
