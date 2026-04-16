

import {
  MapPin, Share2, Sun, Moon, Sunrise, Sunset,
  Volume2, VolumeX, CheckCircle2, Circle,
  Quote, Home, Calendar, Compass, Settings
} from 'lucide-react';

// ✅ NavItem FIRST (fix hoisting issue)
const NavItem = ({ icon, label, active }) => (
  <button className={`flex flex-col items-center gap-1 ${active ? 'text-[#4A6B56]' : 'text-gray-400'}`}>
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default function TerraPrayerApp() {

  const prayers = [
    { id: 1, name: 'Fajr', time: '04:45 AM', status: 'completed', icon: Sunrise, sound: true },
    { id: 2, name: 'Dhuhr', time: '12:05 PM', status: 'current', icon: Sun, sound: true },
    { id: 3, name: 'Asr', time: '03:30 PM', status: 'upcoming', icon: Sun, sound: false },
    { id: 4, name: 'Maghrib', time: '06:15 PM', status: 'upcoming', icon: Sunset, sound: true },
    { id: 5, name: 'Isha', time: '07:30 PM', status: 'upcoming', icon: Moon, sound: true },
  ];

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#2B3630] flex justify-center">

      {/* ✅ Responsive container */}
      <div className="w-full max-w-md md:max-w-2xl lg:max-w-4xl flex flex-col relative pb-20">

        {/* Header */}
        <header className="px-5 pt-6 md:pt-10 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm font-medium text-gray-600">
            <MapPin size={18} className="text-[#4A6B56]" />
            <span>Dhaka</span>
          </div>

          <h1 className="font-serif font-bold text-lg md:text-xl text-[#4A6B56]">
            Terra Prayer
          </h1>

          <button className="p-2 text-gray-500 hover:text-[#4A6B56]">
            <Share2 size={20} />
          </button>
        </header>

        {/* Date */}
        <div className="text-center mb-6 px-4 md:px-6">
          <p className="text-sm text-gray-500">
            {new Date().toDateString()}
          </p>
          <p className="text-lg md:text-xl font-serif font-bold text-[#8B7355] mt-1">
            29 Ramadan 1446
          </p>
        </div>

        {/* Layout */}
        <div className="px-4 md:px-6 grid md:grid-cols-2 gap-6">

          {/* LEFT */}
          <div className="space-y-6">

            {/* Upcoming Card */}
            <div className="bg-[#4A6B56] text-white p-5 md:p-6 rounded-3xl shadow-lg relative overflow-hidden">

              <div className="absolute top-0 right-0 opacity-10">
                <Sun size={120} />
              </div>

              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-xs uppercase opacity-70">Upcoming Prayer</p>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold">Dhuhr</h2>
                </div>

                <div className="bg-white/20 px-3 py-1 rounded-lg text-sm font-bold">
                  12:05 PM
                </div>
              </div>

              {/* Countdown */}
              <div>
                <p className="text-sm opacity-70 mb-2">Time remaining</p>
                <div className="flex gap-3 flex-wrap">
                  <div className="flex-1 min-w-[60px] bg-white/10 p-3 rounded-xl text-center">
                    <span className="text-2xl md:text-3xl font-bold block">02</span>
                    <span className="text-xs opacity-70">Hr</span>
                  </div>
                  <div className="flex-1 min-w-[60px] bg-white/10 p-3 rounded-xl text-center">
                    <span className="text-2xl md:text-3xl font-bold block">15</span>
                    <span className="text-xs opacity-70">Min</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Schedule */}
            <div>
              <h3 className="font-bold text-lg mb-3">Today's Schedule</h3>

              <div className="space-y-3">
                {prayers.map((prayer) => {
                  const Icon = prayer.icon;
                  const isCurrent = prayer.status === 'current';
                  const isCompleted = prayer.status === 'completed';

                  return (
                    <div
                      key={prayer.id}
                      className={`flex justify-between items-center p-4 rounded-2xl ${
                        isCurrent
                          ? 'bg-[#EBE9E4] border-l-4 border-[#4A6B56]'
                          : 'bg-[#F5F2EB]'
                      }`}
                    >

                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${isCurrent ? 'bg-white' : 'bg-gray-200/50'}`}>
                          <Icon size={18} className={isCurrent ? 'text-[#4A6B56]' : 'text-gray-500'} />
                        </div>

                        <div>
                          <p className="font-serif font-bold">{prayer.name}</p>

                          <div className="flex items-center gap-1 mt-1">
                            {isCompleted ? (
                              <>
                                <CheckCircle2 size={12} className="text-[#4A6B56]" />
                                <span className="text-[10px] text-[#4A6B56] font-bold">COMPLETED</span>
                              </>
                            ) : (
                              <>
                                <Circle size={12} className="text-gray-400" />
                                <span className="text-[10px] text-gray-400 font-bold">TRACK</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">{prayer.time}</span>
                        {prayer.sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT */}
          <div className="space-y-6">

            {/* Quote */}
            <div className="bg-[#F5F2EB] p-5 rounded-2xl">
            <Quote size={22} className="text-[#4A6B56] opacity-50 mb-2" />

            <p className="text-sm italic text-gray-600 mb-2">
              "The month of Ramadan [is that] in which was revealed the Qur'an..."
            </p>

            <p className="text-xs font-bold text-[#4A6B56]">
              Al-Baqarah 2:185
            </p>
          </div>

          </div>

        </div>

        {/* Bottom Nav (mobile only) */}
        <nav className="fixed md:hidden bottom-0 left-0 right-0 bg-white border-t px-6 py-3 flex justify-between shadow">
          <NavItem icon={<Home size={22} />} label="Home" active />
          <NavItem icon={<Calendar size={22} />} label="Calendar" />
          <NavItem icon={<Compass size={22} />} label="Qibla" />
          <NavItem icon={<Settings size={22} />} label="Settings" />
        </nav>

      </div>
    </div>
  );
}