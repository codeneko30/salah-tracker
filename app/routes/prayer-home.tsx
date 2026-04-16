import { MapPin, Sun, Sunrise, Sunset, Moon, Bell, BellOff, Volume2, Compass, Settings, Quote } from 'lucide-react';

export default function PrayerTimes() {
  const prayers = [
    { name: 'Fajr', time: '3:42 AM', icon: <Sunrise className="w-5 h-5 text-[#888E89]" />, status: 'silent', active: false },
    { name: 'Dhuhr', time: '1:05 PM', icon: <Sun className="w-5 h-5 text-[#42684F]" />, status: 'active', active: true },
    { name: 'Asr', time: '5:01 PM', icon: <Sun className="w-5 h-5 text-[#888E89]" />, status: 'notify', active: false },
    { name: 'Maghrib', time: '8:48 PM', icon: <Sunset className="w-5 h-5 text-[#888E89]" />, status: 'notify', active: false },
    { name: 'Isha', time: '10:12 PM', icon: <Moon className="w-5 h-5 text-[#888E89]" />, status: 'silent', active: false },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] font-sans flex justify-center">
      {/* Mobile-sized Container */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">

        {/* Header */}
        <header className="flex items-center justify-between px-5 h-16 bg-[#FDFBF7] sticky top-0 z-10">
          <div className="flex items-center space-x-1.5">
            <MapPin className="w-5 h-5 text-[#42684F]" />
            <span className="text-[#42684F] text-sm font-bold font-serif">London, UK</span>
          </div>
          <h1 className="text-[#42684F] text-lg font-bold font-serif">Terra Prayer</h1>
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100"
            alt="Profile"
            className="w-10 h-10 rounded-xl object-cover bg-[#22352F]"
          />
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 px-5 pt-3 pb-28 space-y-7 overflow-y-auto">

          {/* Top Dates */}
          <div className="text-center">
            <span className="text-[10px] font-bold tracking-widest text-[#8B918C] font-sans uppercase">
              Monday, 15 May 2024
            </span>
            <p className="text-base font-serif font-semibold text-[#8B775A] mt-1">
              Dhul-Qadah 7, 1445 AH
            </p>
          </div>

          {/* Next Prayer Hero Banner */}
          <div className="relative bg-[#42684F] bg-gradient-to-br from-[#4A7257] to-[#395944] rounded-[32px] p-6 h-[215px] flex flex-col justify-between items-center text-white overflow-hidden shadow-sm">
            {/* Soft grid/textured background overlay simulation */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />

            <div className="bg-white/20 rounded-full px-4 py-1.5 backdrop-blur-sm z-10">
              <span className="text-[10px] font-bold tracking-wider font-sans">NEXT: DHUHR</span>
            </div>

            <div className="flex flex-col items-center z-10 mb-2">
              <div className="flex items-baseline space-x-1.5">
                <span className="text-[60px] font-bold tracking-tight font-sans leading-none">01:24</span>
                <span className="text-sm font-medium text-[#CFE4D6] font-sans">remaining</span>
              </div>
              <span className="text-sm font-medium text-[#CFE4D6] mt-2 font-sans">Dhuhr is at 1:05 PM</span>
            </div>
          </div>

          {/* Daily Schedule Heading */}
          <div className="flex items-center justify-between px-1">
            <h2 className="text-2xl font-serif font-bold text-[#202422]">Daily Schedule</h2>
            <div className="flex items-start space-x-1.5 text-[10.5px] text-[#555B56] font-sans max-w-[120px] leading-tight">
              <Compass className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-[#8B918C]" />
              <span>Calculated for your location</span>
            </div>
          </div>

          {/* Prayer Timetable List */}
          <div className="space-y-3">
            {prayers.map((prayer, index) => (
              <div
                key={index}
                className={`flex items-center justify-between h-[76px] rounded-[24px] px-5 relative transition-all ${
                  prayer.active ? 'bg-[#EFF2EE] border-2 border-[#42684F]' : 'bg-[#F4F1EA]'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    prayer.active ? 'bg-[#DFEBE3]' : 'bg-[#EAE4D9]'
                  }`}>
                    {prayer.icon}
                  </div>
                  <div>
                    <h3 className={`font-bold text-[15px] font-sans ${prayer.active ? 'text-[#42684F]' : 'text-[#202422]'}`}>
                      {prayer.name}
                    </h3>
                    <p className="text-[12px] text-[#707571] mt-0.5 font-sans">{prayer.time}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  {prayer.active && (
                    <span className="bg-[#DFEBE3] text-[#42684F] text-[9.5px] font-bold tracking-wider px-2.5 py-1.5 rounded-full font-sans">
                      CURRENT
                    </span>
                  )}
                  {prayer.status === 'notify' && (
                    <Bell className={`w-5 h-5 ${prayer.active ? 'text-[#42684F] fill-[#42684F]' : 'text-[#8B918C]'}`} />
                  )}
                  {prayer.status === 'active' && (
                    <Bell className="w-5 h-5 text-[#42684F] fill-[#42684F]" />
                  )}
                  {prayer.status === 'silent' && (
                    <Volume2 className="w-5 h-5 text-[#C2C7C3]" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Daily Quote Card */}
          <div className="bg-[#F4F1EA] rounded-[32px] p-6 flex flex-col space-y-3">
            <Quote className="w-6 h-6 text-[#A08866] fill-[#A08866]" />
            <p className="font-serif italic text-[14px] text-[#555B56] leading-relaxed">
              "And seek help through patience and prayer, and indeed, it is difficult except for the humbly submissive [to Allah]."
            </p>
            <span className="text-[11px] font-bold font-sans text-[#8B775A] tracking-wider">
              — AL-BAQARAH 2:45
            </span>
          </div>

        </div>

        {/* Bottom App Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-[#FCFAF5] border-t border-[#F0EBE1] flex justify-around items-center h-16 px-4 max-w-md mx-auto z-10">
          <NavItem icon={<Sunrise className="w-5 h-5" />} label="Prayer" active={true} />
          <NavItem icon={<Compass className="w-5 h-5" />} label="Qibla" active={false} />
          <NavItem icon={<Moon className="w-5 h-5" />} label="Siam" active={false} />
          <NavItem icon={<Bell className="w-5 h-5" />} label="Reminders" active={false} />
          <NavItem icon={<Settings className="w-5 h-5" />} label="Settings" active={false} />
        </nav>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <div className="flex flex-col items-center justify-center cursor-pointer w-1/5 h-full relative">
      {active ? (
        <>
          <div className="bg-[#DFE7DD] w-14 h-8 rounded-full flex items-center justify-center absolute top-1.5">
            <span className="text-[#42684F]">{icon}</span>
          </div>
          <span className="text-[10px] font-semibold text-[#42684F] absolute bottom-1.5 font-sans">
            {label}
          </span>
        </>
      ) : (
        <>
          <span className="text-[#8B918C] mb-0.5">{icon}</span>
          <span className="text-[10px] font-semibold text-[#8B918C] font-sans">{label}</span>
        </>
      )}
    </div>
  );
}