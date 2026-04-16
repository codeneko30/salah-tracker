

import  { useState } from 'react';
import { MapPin, BookOpen, Droplet, Heart, Moon, Plus, Compass, Bell, Settings, Home } from 'lucide-react';

export default function RemindersScreen() {
  const [reminders, setReminders] = useState([
    { id: 1, title: 'Quran recitation', time: 'After Fajr prayer', icon: <BookOpen className="w-5 h-5 text-[#436850]" />, iconBg: 'bg-[#CFE6D6]', enabled: true },
    { id: 2, title: 'Morning Dhikr', time: '07:30 AM', icon: <Droplet className="w-5 h-5 text-[#B88E34]" />, iconBg: 'bg-[#F9E6B7]', enabled: true },
    { id: 3, title: 'Evening Adhkar', time: 'Before Maghrib', icon: <Heart className="w-5 h-5 text-[#6B716C]" />, iconBg: 'bg-[#E3E4E0]', enabled: false },
    { id: 4, title: 'Night Reflection', time: '10:00 PM', icon: <Moon className="w-5 h-5 text-[#436850]" />, iconBg: 'bg-[#CFE6D6]', enabled: true },
  ]);

  const toggleReminder = (id) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] font-sans flex justify-center">
      {/* Viewport container to simulate exact mobile feel */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">

        {/* Header */}
        <header className="flex items-center justify-between px-5 h-16 bg-[#FDFBF7] sticky top-0 z-10">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-[#436850]" />
            <span className="text-[#436850] text-base font-bold font-serif">Terra Prayer</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100"
            alt="Profile"
            className="w-10 h-10 rounded-xl object-cover border border-gray-100"
          />
        </header>

        {/* Main Content Area */}
        <div className="flex-1 px-5 pt-4 pb-28 space-y-6 overflow-y-auto">

          {/* Heading */}
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#202422]">Reminders</h1>
            <p className="text-[#707571] text-[14.5px] mt-1.5 leading-relaxed font-sans">
              Nurture your spirit with gentle nudges throughout your day.
            </p>
          </div>

          {/* Today's Focus Card (Quote banner) */}
          <div className="relative bg-[#F1E9DC] rounded-[2rem] p-6 overflow-hidden flex flex-col justify-between h-[180px]">
            {/* Soft circle design watermark */}
            <div className="absolute top-[-20px] right-[-20px] w-24 h-24 border-[16px] border-[#E5DEC1]/40 rounded-full"></div>
            <div className="absolute top-[30px] right-[40px] w-20 h-20 border-[2px] border-[#E5DEC1]/60 rounded-full"></div>

            <div>
              <span className="text-[11px] font-bold tracking-widest text-[#857154] font-sans">
                TODAY'S FOCUS
              </span>
              <p className="font-serif italic text-[16px] font-medium text-[#202422] leading-snug mt-3 pr-8">
                "And seek help through patience and prayer..."
              </p>
            </div>
            <div className="flex items-center space-x-2 text-[#7B684E]">
              <BookOpen className="w-4 h-4" />
              <span className="text-[13px] font-medium font-serif">Al-Baqarah 2:45</span>
            </div>
          </div>

          {/* Reminder Toggle Cards */}
          <div className="space-y-3">
            {reminders.map((reminder) => (
              <div
                key={reminder.id}
                className="flex items-center justify-between bg-[#F4F1EA] h-[84px] rounded-2xl px-4"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 ${reminder.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    {reminder.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[15px] text-[#202422] font-sans">
                      {reminder.title}
                    </h3>
                    <p className="text-xs text-[#707571] mt-0.5 font-sans">
                      {reminder.time}
                    </p>
                  </div>
                </div>

                {/* Switch Toggle UI */}
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    reminder.enabled ? 'bg-[#436850]' : 'bg-[#C4C9C5]'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      reminder.enabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Bottom decorative quote section & FAB spacer */}
          <div className="flex flex-col items-center justify-center pt-2 pb-6 relative">
            <p className="font-serif italic text-[14px] text-center max-w-[260px] text-[#555B56] leading-relaxed">
              "Small, consistent deeds are most beloved to the Divine."
            </p>
            <div className="w-32 h-[1px] bg-[#EAE8E0] mt-4"></div>
          </div>
        </div>

        {/* Floating Action Button (FAB) */}
        <button className="absolute bottom-[90px] right-5 w-14 h-14 bg-[#436850] rounded-3xl flex items-center justify-center text-white shadow-lg hover:opacity-95 z-10">
          <Plus className="w-6 h-6 stroke-[3px]" />
        </button>

        {/* Bottom Navigation Bar */}
        <nav className="fixed bottom-0 left-0 right-0 bg-[#FCFAF5] border-t border-[#F0EBE1] flex justify-around items-center h-16 px-4 max-w-md mx-auto z-10">
          <NavItem icon={<Home className="w-5 h-5" />} label="Prayer" active={false} />
          <NavItem icon={<Compass className="w-5 h-5" />} label="Qibla" active={false} />
          <NavItem icon={<Moon className="w-5 h-5" />} label="Siam" active={false} />
          <NavItem icon={<Bell className="w-5 h-5" />} label="Reminders" active={true} />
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