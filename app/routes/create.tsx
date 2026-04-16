import { ChevronLeft, Sunrise, Sun, Sunset, Clock, Check } from 'lucide-react';
import { useState } from 'react';
export default function NewReminder() {
  const [reminderType, setReminderType] = useState('prayer-linked');
  const [selectedPrayer, setSelectedPrayer] = useState('Fajr');
  const [offsetType, setOffsetType] = useState('after');
  const [repeatType, setRepeatType] = useState('Daily');

  const prayers = [
    { name: 'Fajr', icon: <Sunrise className="w-5 h-5" /> },
    { name: 'Dhuhr', icon: <Sun className="w-5 h-5" /> },
    { name: 'Asr', icon: <Sun className="w-5 h-5" /> },
    { name: 'Maghrib', icon: <Sunset className="w-5 h-5" /> },
    { name: 'Isha', icon: <Sunset className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D312E] font-sans flex justify-center">
      {/* Mobile viewport container */}
      <div className="w-full max-w-md bg-[#FAF8F5] relative min-h-screen flex flex-col shadow-sm">
        
        {/* Header */}
        <header className="flex items-center justify-between px-5 h-14 bg-[#FAF8F5] border-b border-[#F0EBE1] sticky top-0 z-10">
          <div className="flex items-center">
            <button className="text-[#436850] mr-4 hover:bg-gray-100 p-1 rounded-full transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="text-[#2D312E] text-lg font-semibold font-serif">New Reminder</h1>
          </div>
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100"
            alt="Profile"
            className="w-9 h-9 rounded-full object-cover border border-gray-200"
          />
        </header>

        {/* Form Content */}
        <div className="flex-1 px-5 py-6 space-y-7 overflow-y-auto pb-28">
          
          {/* Section: Label */}
          <div>
            <label className="block text-sm font-semibold text-[#3A3F3B] mb-2 font-sans">Label</label>
            <input 
              type="text" 
              placeholder="e.g. Quran recitation"
              className="w-full h-12 px-4 rounded-2xl bg-[#F2EFE9] border-none text-[#2D312E] placeholder-[#8B918C] focus:outline-none focus:ring-2 focus:ring-[#436850]"
            />
          </div>

          {/* Section: Reminder Type */}
          <div>
            <label className="block text-sm font-semibold text-[#3A3F3B] mb-2 font-sans">Reminder Type</label>
            <div className="flex bg-[#F2EFE9] rounded-full p-1 h-12">
              <button 
                onClick={() => setReminderType('prayer-linked')}
                className={`flex-1 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                  reminderType === 'prayer-linked' ? 'bg-[#436850] text-white shadow-sm' : 'text-[#555B56]'
                }`}
              >
                Prayer-linked
              </button>
              <button 
                onClick={() => setReminderType('fixed-time')}
                className={`flex-1 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                  reminderType === 'fixed-time' ? 'bg-[#436850] text-white shadow-sm' : 'text-[#555B56]'
                }`}
              >
                Fixed time
              </button>
            </div>
          </div>

          {/* Section: Linked Prayer */}
          <div>
            <label className="block text-sm font-semibold text-[#3A3F3B] mb-2 font-sans">Linked Prayer</label>
            <div className="flex space-x-3 overflow-x-auto pb-2 hide-scrollbar">
              {prayers.map((prayer) => {
                const isSelected = selectedPrayer === prayer.name;
                return (
                  <button
                    key={prayer.name}
                    onClick={() => setSelectedPrayer(prayer.name)}
                    className={`flex-shrink-0 flex flex-col items-center justify-center w-[72px] h-[72px] rounded-2xl transition-all ${
                      isSelected ? 'bg-[#DFEBE3] border-2 border-[#436850] text-[#436850]' : 'bg-[#F2EFE9] text-[#555B56]'
                    }`}
                  >
                    <span className={isSelected ? 'text-[#436850]' : 'text-[#707571]'}>
                      {prayer.icon}
                    </span>
                    <span className="text-xs font-medium mt-1.5">{prayer.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section: Time Offset */}
          <div>
            <label className="block text-sm font-semibold text-[#3A3F3B] mb-2 font-sans">Time Offset</label>
            <div className="flex items-center space-x-3 mb-3">
              <div className="flex bg-[#F2EFE9] rounded-full p-1 h-12 w-44">
                <button 
                  onClick={() => setOffsetType('before')}
                  className={`flex-1 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                    offsetType === 'before' ? 'bg-white text-[#436850] shadow-sm' : 'text-[#555B56]'
                  }`}
                >
                  Before
                </button>
                <button 
                  onClick={() => setOffsetType('after')}
                  className={`flex-1 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                    offsetType === 'after' ? 'bg-white text-[#436850] shadow-sm' : 'text-[#555B56]'
                  }`}
                >
                  After
                </button>
              </div>

              <div className="flex-1 h-12 bg-[#F2EFE9] rounded-2xl flex items-center justify-between px-4">
                <span className="font-bold text-[#2D312E] text-base">15</span>
                <span className="text-[#707571] text-sm">minutes</span>
              </div>
            </div>

            {/* Summary Box */}
            <div className="flex items-center space-x-3 bg-[#DFE7DD]/60 rounded-2xl p-4">
              <Clock className="w-5 h-5 text-[#436850]" />
              <span className="text-sm font-medium text-[#436850]">
                15 minutes after Fajr — approx. 5:22 AM
              </span>
            </div>
          </div>

          {/* Section: Repeat */}
          <div>
            <label className="block text-sm font-semibold text-[#3A3F3B] mb-2 font-sans">Repeat</label>
            <div className="grid grid-cols-2 gap-3">
              {['Daily', 'Weekly', 'Specific days', 'One-time'].map((type) => {
                const isSelected = repeatType === type;
                return (
                  <button
                    key={type}
                    onClick={() => setRepeatType(type)}
                    className={`h-12 px-4 rounded-2xl flex items-center justify-center text-sm font-medium transition-all ${
                      isSelected ? 'bg-[#436850] text-white' : 'bg-[#F2EFE9] text-[#555B56]'
                    }`}
                  >
                    {type}
                    {isSelected && <Check className="w-4 h-4 ml-1.5" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#FAF8F5] border-t border-[#F0EBE1] p-5 max-w-md mx-auto z-10">
          <button className="w-full h-14 bg-[#436850] text-white rounded-2xl font-semibold text-base flex items-center justify-center shadow-md hover:opacity-90 mb-3">
            Save Reminder
          </button>
          <button className="w-full h-12 text-[#3A3F3B] font-semibold text-sm flex items-center justify-center hover:bg-gray-100/50 rounded-2xl transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}