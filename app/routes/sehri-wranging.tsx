import  { useState } from 'react';
import { Menu, Timer, Moon, Sunrise, CheckCircle2, Circle, Home, Compass, BookOpen, Bell } from 'lucide-react';

export default function MyReminders() {
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Intention (Niyyah)', completed: true },
    { id: 2, text: 'Drink 500ml Water', completed: false },
    { id: 3, text: 'Brush Teeth', completed: false },
  ]);

  const toggleCheck = (id) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] font-sans flex justify-center">
      {/* Viewport container to maintain mobile viewport on desktop */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">

        {/* Header */}
        <header className="flex items-center justify-between px-5 h-16 bg-[#FDFBF7] sticky top-0 z-10">
          <button className="text-[#436850] hover:bg-gray-100 p-1.5 rounded-full transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-[#2D312E] text-lg font-serif font-bold">My Reminders</h1>
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100"
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border border-gray-200"
          />
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 px-5 pt-3 pb-28 space-y-6 overflow-y-auto">

          {/* Simulated Push Notification Card */}
          <div className="bg-[#F2EEE4] rounded-[32px] p-5 flex items-start space-x-3.5 relative shadow-sm">
            <span className="absolute top-5 right-5 text-[11px] font-medium text-[#8B918C]">Now</span>
            <div className="w-12 h-12 bg-[#436850] rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-serif font-bold text-lg">T</span>
            </div>
            <div className="flex-1 pr-6">
              <span className="text-[10px] font-bold tracking-widest text-[#436850] uppercase font-sans">
                TERRA PRAYER
              </span>
              <h3 className="text-[15px] font-serif font-bold text-[#202422] mt-0.5">
                Sehri Ending Soon
              </h3>
              <p className="text-[12px] text-[#555B56] mt-1 font-sans leading-snug">
                15 minutes remaining until Sehri ends (4:30 AM).
              </p>
            </div>
          </div>

          {/* Countdown Card */}
          <div className="bg-[#F4F1EA] rounded-[36px] p-7 flex flex-col items-center justify-center h-[180px] shadow-sm">
            <span className="text-[11px] font-bold tracking-widest text-[#8B775A] font-sans uppercase">
              COUNTDOWN TO FAJR
            </span>
            <span className="text-[64px] font-bold tracking-tight text-[#202422] font-sans leading-none mt-1">
              14:52
            </span>
            <div className="flex items-center space-x-1.5 mt-3 text-[#436850]">
              <Timer className="w-4 h-4" />
              <span className="text-[12.5px] font-semibold font-sans">Finish your meal soon</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#F4F1EA] rounded-[32px] p-6 h-[120px] flex flex-col justify-between relative overflow-hidden">
              <div className="flex justify-between items-start">
                <Moon className="w-5 h-5 text-[#8B775A] fill-[#8B775A]" />
                <span className="text-[10px] font-bold tracking-wider text-[#8B918C] font-sans uppercase">
                  TODAY
                </span>
              </div>
              <div>
                <span className="text-[21px] font-serif font-bold text-[#202422]">Day 14</span>
                <p className="text-[11px] text-[#707571] font-sans mt-0.5">Ramadan 1445 AH</p>
              </div>
            </div>

            <div className="bg-[#F4F1EA] rounded-[32px] p-6 h-[120px] flex flex-col justify-between relative overflow-hidden">
              <span className="text-[10px] font-bold tracking-wider text-[#8B918C] font-sans uppercase">
                SUNRISE
              </span>
              <span className="text-[21px] font-serif font-bold text-[#202422]">5:48 AM</span>
              {/* Background soft sun motif style offset */}
              <div className="absolute bottom-[-15px] right-[-15px] w-16 h-16 bg-[#E8E3D5] rounded-full filter blur-xl opacity-60"></div>
              <Sunrise className="absolute bottom-2 right-4 w-10 h-10 text-[#C9C4B5]" />
            </div>
          </div>

          {/* Beautiful Quote Banner */}
          <div 
            className="relative h-[180px] rounded-[36px] overflow-hidden flex flex-col justify-end p-7 bg-cover bg-center shadow-md"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80")' }}
          >
            {/* Dark Linear Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="z-10 text-white">
              <p className="font-serif italic text-[17px] font-medium leading-relaxed">
                "Indeed, the dawn is a witness."
              </p>
              <p className="text-[10.5px] font-bold tracking-widest text-[#CFE4D6] mt-2 font-sans uppercase">
                SURAH AL-ISRA 78
              </p>
            </div>
          </div>

          {/* Checklist Area */}
          <div>
            <span className="text-[11px] font-bold tracking-widest text-[#707571] font-sans uppercase px-1">
              PRE-DAWN CHECKLIST
            </span>
            <div className="bg-white rounded-[28px] mt-2 shadow-sm flex flex-col overflow-hidden">
              {checklist.map((item, index) => (
                <div key={item.id} className="relative">
                  <div 
                    onClick={() => toggleCheck(item.id)}
                    className="flex items-center justify-between h-[64px] px-6 cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <span className={`text-[14px] font-semibold font-sans ${item.completed ? 'text-[#707571]' : 'text-[#202422]'}`}>
                      {item.text}
                    </span>
                    {item.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-[#436850] fill-[#FDFBF7]" />
                    ) : (
                      <Circle className="w-6 h-6 text-[#C2C7C3]" />
                    )}
                  </div>
                  {index !== checklist.length - 1 && (
                    <div className="absolute left-6 right-6 bottom-0 h-[1px] bg-[#F0EBE1]" />
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom App Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-[#FCFAF5] border-t border-[#F0EBE1] flex justify-around items-center h-16 px-4 max-w-md mx-auto z-10">
          <NavItem icon={<Home className="w-5 h-5" />} label="Home" active={false} />
          <NavItem icon={<Compass className="w-5 h-5" />} label="Qibla" active={false} />
          <NavItem icon={<BookOpen className="w-5 h-5" />} label="Prayer" active={false} />
          <NavItem icon={<Bell className="w-5 h-5" />} label="Reminders" active={true} />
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
          <div className="bg-[#DFE7DD] w-16 h-8 rounded-full flex items-center justify-center absolute top-1.5">
            <span className="text-[#436850]">{icon}</span>
          </div>
          <span className="text-[10px] font-bold text-[#436850] absolute bottom-1.5 font-sans">
            {label}
          </span>
        </>
      ) : (
        <>
          <span className="text-[#8B918C] mb-0.5">{icon}</span>
          <span className="text-[10px] font-bold text-[#8B918C] font-sans">{label}</span>
        </>
      )}
    </div>
  );
}