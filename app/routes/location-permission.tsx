

import { MapPin, Navigation, Search, ShieldCheck, Lock } from "lucide-react";

export default function LocationPermissionScreen() {
  return (
    <div className="min-h-screen bg-[#F9F7F2] font-sans flex flex-col">
      
      {/* Main Container */}
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-start md:justify-center px-4 sm:px-6 md:px-10 py-8 md:py-12 flex-1">
        
        {/* --- Illustration Section --- */}
        <div className="relative mb-8 w-full max-w-sm sm:max-w-md md:max-w-lg">
          
          {/* Background blob */}
          <div className="absolute inset-0 bg-[#E8E4D9] rounded-full scale-90 opacity-50 blur-xl"></div>
          
          {/* Image container */}
          <div className="relative w-full aspect-[4/3] bg-[#2F4F3E] rounded-2xl overflow-hidden shadow-xl flex items-center justify-center">
            
            <img 
              src="https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1000&auto=format&fit=crop" 
              alt="Mosque Illustration" 
              className="w-full h-full object-cover opacity-80 mix-blend-overlay"
            />
            
            <div className="absolute inset-0 bg-[#2F4F3E] opacity-40"></div>
            
            {/* Floating Pin */}
            <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-[#C4A484] p-2 sm:p-3 rounded-full shadow-lg border-4 border-[#F9F7F2]">
              <MapPin className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          </div>
        </div>

        {/* --- Text Content --- */}
        <div className="text-center max-w-md md:max-w-lg space-y-4 mb-8">
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#2F4F3E] leading-tight">
            Get accurate prayer times
          </h1>
          
          <p className="text-gray-500 text-sm sm:text-base md:text-lg leading-relaxed px-2 sm:px-4">
            We need your location to calculate prayer times. It stays on your device — never sent anywhere.
          </p>
        </div>

        {/* --- Actions --- */}
        <div className="w-full max-w-xs sm:max-w-sm md:max-w-md space-y-4">
          
          {/* Primary Button */}
          <button className="w-full bg-[#4A6B56] hover:bg-[#3d5a48] active:scale-95 text-white font-semibold py-3 sm:py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-md transition-all text-sm sm:text-base md:text-lg">
            <Navigation size={18} />
            Enable Location
          </button>

          {/* Secondary Button */}

          <button className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-[#4A6B56] transition-colors group">
              <Search size={16} className="group-hover:text-[#4A6B56]" />
              <span className="text-sm font-medium border-b border-gray-300 group-hover:border-[#4A6B56] pb-0.5">
                Choose city manually
              </span>
            </button>

        </div>

        {/* --- Footer --- */}
        <div className="mt-10 md:mt-12 flex items-center gap-4 text-[10px] sm:text-xs md:text-sm text-gray-400 font-medium tracking-wide uppercase">
          
          <div className="flex items-center gap-1">
            <ShieldCheck size={14} />
            <span>Privacy First</span>
          </div>
          
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          
          <div className="flex items-center gap-1">
            <Lock size={14} />
            <span>Secure</span>
          </div>
        </div>

      </div>
    </div>
  );
}