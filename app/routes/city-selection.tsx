

import {
    ArrowLeft,
    Search,
    MapPin,
    BookOpen,
    ChevronRight,
    Navigation,
    Home,
    Compass,
    Settings,
    TreePine,
  } from "lucide-react";
  
  // Nav Item
  const NavItem = ({ icon, label, active }) => (
    <button
      className={`flex flex-col items-center gap-1 ${
        active ? "text-green-800" : "text-gray-400"
      } text-xs md:text-[10px] lg:text-sm`}
    >
      {icon}
      <span className="truncate">{label}</span>
    </button>
  );
  
  export default function TerraPrayerScreen() {
    const colors = {
      bg: "bg-[#F9F7F2]",
      card: "bg-[#EBE9E4]",
      textMain: "text-[#2B3630]",
      textSub: "text-[#6B7280]",
      accent: "text-[#4A5D4F]", // 🌿 dark green
      highlight: "bg-[#D8E6D6]",
    };
  
    const popularCities = [
      { name: "Dhaka", country: "BANGLADESH" },
      { name: "Chittagong", country: "BANGLADESH" },
      { name: "Sylhet", country: "BANGLADESH" },
      { name: "Rajshahi", country: "BANGLADESH" },
      { name: "Khulna", country: "BANGLADESH" },
      { name: "Barisal", country: "BANGLADESH" },
      { name: "Mymensingh", country: "BANGLADESH" },
      { name: "Rangpur", country: "BANGLADESH" },
    ];
  
    const searchResults = [
      { name: "Dhaka, Central", sub: "Bangladesh • 23.81°N, 90.41°E" },
      { name: "Dhamrai", sub: "Dhaka Division • Bangladesh" },
    ];
  
    return (
      <div
        className={`min-h-screen ${colors.bg} ${colors.textMain} font-sans flex flex-col relative`}
      >
        {/* Header */}
        <header className="px-4 md:px-6 pt-10 md:pt-12 pb-4 flex items-center justify-between max-w-4xl mx-auto w-full">
          <button className="p-2 -ml-2">
            <ArrowLeft size={22} className={colors.accent} />
          </button>
  
          <div className="flex items-center gap-2">
            <TreePine size={18} className={colors.accent} />
            <span
              className={`font-serif font-bold text-base md:text-lg ${colors.accent}`}
            >
              Terra Prayer
            </span>
          </div>
  
          <div className="w-8"></div>
        </header>
  
        {/* Main */}
        <main className="flex-1 px-4 md:px-6 overflow-y-auto max-w-4xl mx-auto w-full pb-28">
          {/* Title */}
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-serif font-bold mb-2">
              Find your city
            </h1>
            <p className={`${colors.textSub} text-sm md:text-base`}>
              Select your current location to get accurate prayer times and Qibla
              direction.
            </p>
          </div>
  
          {/* Search */}
          <div className="relative mb-8">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Type a city name..."
              className={`w-full ${colors.card} rounded-2xl py-3 md:py-4 pl-10 md:pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-800/20 text-sm md:text-base`}
            />
          </div>
  
          {/* Popular Cities */}
          <div className="mb-8">
            <h2 className="font-bold text-base md:text-lg mb-4">Popular cities</h2>
  
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {popularCities.map((city, index) => (
                <button
                  key={index}
                  className={`${colors.card} p-3 md:p-4 rounded-2xl text-left hover:bg-gray-200 active:bg-gray-300 transition`}
                >
                  <span className="block font-bold text-sm md:text-base">
                    {city.name}
                  </span>
                  <span className="block text-[10px] md:text-xs text-gray-500 mt-1 truncate">
                    {city.country}
                  </span>
                </button>
              ))}
            </div>
          </div>
  
          {/* Search Results */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-base md:text-lg">Search results</h2>
              <button className="flex items-center gap-1 text-xs md:text-sm font-semibold text-green-800">
                <Navigation size={12} />
                Use Location
              </button>
            </div>
  
            <div className="space-y-3">
              {searchResults.map((result, index) => (
                <div
                  key={index}
                  className="bg-white p-3 md:p-4 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${colors.highlight}`}>
                      <MapPin size={14} className={colors.accent} />
                    </div>
  
                    <div>
                      <h3 className="font-bold text-sm md:text-base">{result.name}</h3>
                      <p className="text-xs md:text-sm text-gray-500 truncate">
                        {result.sub}
                      </p>
                    </div>
                  </div>
  
                  <ChevronRight size={16} className="text-gray-400" />
                </div>
              ))}
            </div>
          </div>
  
          {/* Helper */}
          <div className="flex flex-col items-center text-center py-8">
            <div
              className={`w-14 h-14 md:w-16 md:h-16 rounded-full ${colors.card} flex items-center justify-center mb-4`}
            >
              <BookOpen size={22} className={colors.accent} />
            </div>
  
            <p className="text-sm md:text-base text-gray-500 max-w-xs md:max-w-sm">
              Don't see your city? Try typing the district name.
            </p>
          </div>
        </main>
  
        {/* Bottom Nav */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t px-4 md:px-6 py-2 md:py-3 flex justify-between items-center max-w-4xl mx-auto w-full">
          <NavItem icon={<Home size={18} />} label="Home" />
          <NavItem icon={<Compass size={18} />} label="Qibla" />
          <NavItem icon={<Navigation size={18} />} label="Prayer" />
          <NavItem icon={<Settings size={18} />} label="Settings" active />
        </nav>
      </div>
    );
  }