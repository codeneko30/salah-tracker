import  { useState } from 'react';
import { ChevronLeft, Sunrise, Sun, Sunset, Moon, Home, Compass, BookOpen, Settings } from 'lucide-react';

export default function PrayerNotifications() {
  const [notifs, setNotifs] = useState({
    Fajr: 'Azan',
    Dhuhr: 'Silent',
    Asr: 'Azan',
    Maghrib: 'Azan',
    Isha: 'Azan',
  });

  const prayers = [
    { name: 'Fajr', time: '04:45 AM', icon: <Sunrise className="w-5 h-5 text-[#436850]" />, iconBg: 'bg-[#CFE6D6]' },
    { name: 'Dhuhr', time: '12:05 PM', icon: <Sun className="w-5 h-5 text-[#C99C35]" />, iconBg: 'bg-[#FCEEA1]' },
    { name: 'Asr', time: '03:30 PM', icon: <Sun className="w-5 h-5 text-[#888E89]" />, iconBg: 'bg-[#EAE4D9]' },
    { name: 'Maghrib', time: '06:15 PM', icon: <Sunset className="w-5 h-5 text-[#D16464]" />, iconBg: 'bg-[#FCD9D9]' },
    { name: 'Isha', time: '07:30 PM', icon: <Moon className="w-5 h-5 text-white" />, iconBg: 'bg-[#202422]' },
  ];

  const setAllToAzan = () => {
    setNotifs({ Fajr: 'Azan', Dhuhr: 'Azan', Asr: 'Azan', Maghrib: 'Azan', Isha: 'Azan' });
  };

  const turnAllOff = () => {
    setNotifs({ Fajr: 'Off', Dhuhr: 'Off', Asr: 'Off', Maghrib: 'Off', Isha: 'Off' });
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#202422] font-sans flex justify-center">
      {/* Mobile viewport container */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">

        {/* Header */}
        <header className="flex items-center px-5 h-14 bg-[#FDFBF7] sticky top-0 z-10">
          <button className="text-[#436850] mr-4 hover:bg-gray-100 p-1.5 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[#436850] text-lg font-bold font-serif">Settings</h1>
        </header>

        {/* Content Area */}
        <div className="flex-1 px-5 pt-4 pb-24 overflow-y-auto space-y-6">

          {/* Heading Section */}
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#202422]">Prayer Notifications</h1>
            <p className="text-[#707571] text-[14.5px] mt-1.5 leading-relaxed font-sans">
              Customize how you want to be reminded for each daily prayer.
            </p>
          </div>

          {/* Top Quick Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={setAllToAzan}
              className="h-11 px-5 border-2 border-[#436850] text-[#436850] rounded-full text-sm font-semibold tracking-wide hover:bg-[#EFF2EE]"
            >
              Set all to Azan
            </button>
            <button
              onClick={turnAllOff}
              className="text-sm font-semibold text-[#707571] hover:text-[#202422]"
            >
              Turn all off
            </button>
          </div>

          {/* Prayer Cards List */}
          <div className="space-y-4">
            {prayers.map((prayer) => (
              <div key={prayer.name} className="bg-[#F4F1EA] rounded-[24px] p-5 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-11 h-11 ${prayer.iconBg} rounded-full flex items-center justify-center flex-shrink-0`}>
                    {prayer.icon}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[16px] text-[#202422]">
                      {prayer.name}
                    </h3>
                    <p className="text-[12px] text-[#707571] mt-0.5 font-sans">{prayer.time}</p>
                  </div>
                </div>

                {/* 3-Way Segmented Control Toggle */}
                <div className="bg-[#EAE4D9] h-12 rounded-full p-1 flex items-center w-full">
                  {['Azan', 'Silent', 'Off'].map((mode) => {
                    const isActive = notifs[prayer.name] === mode;
                    return (
                      <button
                        key={mode}
                        onClick={() => setNotifs({ ...notifs, [prayer.name]: mode })}
                        className={`flex-1 h-full rounded-full text-[13px] font-semibold tracking-wide transition-all ${
                          isActive ? 'bg-[#436850] text-white shadow-sm' : 'text-[#707571]'
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Beautiful Quote Banner */}
          <div 
            className="relative h-[210px] rounded-[32px] overflow-hidden flex items-center justify-center p-8 text-center bg-cover bg-center shadow-md mt-2"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=600&q=80")' }}
          >
            {/* Gradient Dark Overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />

            <div className="z-10 text-white max-w-[280px]">
              <p className="font-serif italic text-[15px] leading-relaxed drop-shadow-md">
                "Maintain with care the [obligatory] prayers and [in particular] the middle prayer and stand before Allah, devoutly obedient."
              </p>
            </div>
          </div>

        </div>

        {/* Bottom App Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-[#FCFAF5] border-t border-[#F0EBE1] flex justify-around items-center h-16 px-4 max-w-md mx-auto z-10">
          <NavItem icon={<Home className="w-5 h-5" />} label="Home" active={false} />
          <NavItem icon={<Compass className="w-5 h-5" />} label="Qibla" active={false} />
          <NavItem icon={<BookOpen className="w-5 h-5" />} label="Prayers" active={false} />
          <NavItem icon={<Settings className="w-5 h-5" />} label="Settings" active={true} />
        </nav>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <div className="flex flex-col items-center justify-center cursor-pointer w-1/4 h-full relative">
      {active ? (
        <>
          <div className="bg-[#DFE7DD] w-14 h-8 rounded-full flex items-center justify-center absolute top-1.5">
            <span className="text-[#436850]">{icon}</span>
          </div>
          <span className="text-[10px] font-semibold text-[#436850] absolute bottom-1.5 font-sans">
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