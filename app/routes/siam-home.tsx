import { Menu, CalendarDays, SunDim, Settings, ArrowRight, Home, Moon, BookOpen, User } from 'lucide-react';

export default function SiamDashboard() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] font-sans flex justify-center">
      {/* Mobile viewport container */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">

        {/* Header */}
        <header className="flex items-center justify-between px-5 h-16 bg-[#FDFBF7] sticky top-0 z-10">
          <button className="text-[#436850] hover:bg-gray-100 p-1.5 rounded-full transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-[#436850] text-[17px] font-serif font-bold tracking-wide">
            Ramadan Kareem
          </h1>
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100"
            alt="Profile"
            className="w-10 h-10 rounded-xl object-cover bg-[#22352F] border-2 border-[#EAE3D5]"
          />
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 px-5 pt-3 pb-24 space-y-5 overflow-y-auto">

          {/* Heading Section */}
          <div>
            <h2 className="text-[32px] font-serif font-bold text-[#436850] leading-tight">
              Day 29 of Ramadan
            </h2>
            <p className="text-[12.5px] text-[#707571] mt-1 font-sans font-medium">
              Saturday, March 29, 2026 | 29 Ramadan 1446
            </p>
          </div>

          {/* Countdown Card */}
          <div className="bg-[#DFEBE3] bg-gradient-to-br from-[#E2EFE4] to-[#D5E5D8] rounded-[32px] p-6 h-[210px] flex flex-col justify-between items-center text-[#436850] shadow-sm">
            <span className="text-[11px] font-bold tracking-wider font-sans uppercase text-[#71957E]">
              UNTIL IFTAR
            </span>

            {/* Timers Row */}
            <div className="flex items-baseline space-x-1.5">
              <span className="text-[44px] font-bold tracking-tight font-sans leading-none">02</span>
              <span className="text-sm font-medium text-[#71957E] font-sans">hr</span>
              <span className="text-[44px] font-bold tracking-tight font-sans leading-none ml-2">15</span>
              <span className="text-sm font-medium text-[#71957E] font-sans">min</span>
              <span className="text-[44px] font-bold tracking-tight font-sans leading-none ml-2">45</span>
              <span className="text-sm font-medium text-[#71957E] font-sans">sec</span>
            </div>

            {/* Sehri & Iftar Row */}
            <div className="grid grid-cols-2 w-full pt-4 border-t border-[#C7DBD0]">
              <div className="text-center border-r border-[#C7DBD0]">
                <span className="text-[10px] font-bold text-[#71957E] tracking-wider uppercase font-sans">SEHRI ENDS</span>
                <p className="text-[16px] font-bold text-[#202422] mt-0.5 font-sans">04:45 AM</p>
              </div>
              <div className="text-center">
                <span className="text-[10px] font-bold text-[#71957E] tracking-wider uppercase font-sans">IFTAR</span>
                <p className="text-[16px] font-bold text-[#202422] mt-0.5 font-sans">06:15 PM</p>
              </div>
            </div>
          </div>

          {/* Ramadan Calendar Button */}
          <button className="w-full h-[54px] bg-[#497A5B] hover:bg-[#3E684D] text-white rounded-2xl font-bold text-[15px] tracking-wide flex items-center justify-center shadow-sm transition-colors">
            <CalendarDays className="w-5 h-5 mr-2" />
            Ramadan Calendar
          </button>

          {/* Duas Duo Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Sehri Dua */}
            <div className="bg-[#F4F1EA] rounded-[32px] p-6 flex flex-col justify-between h-[210px]">
              <div className="w-11 h-11 rounded-full bg-[#EAE4D9] flex items-center justify-center">
                <SunDim className="w-6 h-6 text-[#555B56]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-[16px] text-[#202422]">Sehri Dua</h3>
                <p className="text-[11px] text-[#707571] mt-1 font-sans leading-snug">
                  Dua for the beginning of the fast
                </p>
              </div>
              <button className="flex items-center text-[#436850] text-[13px] font-bold font-sans hover:underline">
                View Dua <ArrowRight className="w-4 h-4 ml-1 stroke-[2.5px]" />
              </button>
            </div>

            {/* Iftar Dua */}
            <div className="bg-[#F4F1EA] rounded-[32px] p-6 flex flex-col justify-between h-[210px]">
              <div className="w-11 h-11 rounded-full bg-[#EAE4D9] flex items-center justify-center">
                <Settings className="w-5 h-5 text-[#555B56]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-[16px] text-[#202422]">Iftar Dua</h3>
                <p className="text-[11px] text-[#707571] mt-1 font-sans leading-snug">
                  Dua for breaking the fast
                </p>
              </div>
              <button className="flex items-center text-[#436850] text-[13px] font-bold font-sans hover:underline">
                View Dua <ArrowRight className="w-4 h-4 ml-1 stroke-[2.5px]" />
              </button>
            </div>
          </div>

          {/* Today's Virtue Card */}
          <div className="bg-[#F4F1EA] rounded-[32px] h-[155px] overflow-hidden flex shadow-sm">
            <div className="flex-1 flex flex-col justify-center p-6 space-y-2">
              <h3 className="font-serif font-bold text-[16px] text-[#202422]">Today's Virtue</h3>
              <p className="font-sans text-[12px] italic text-[#555B56] leading-relaxed">
                "Feeding the fasting person brings a reward similar to theirs, without decreasing their reward."
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1590779033100-9f60705a2ed3?auto=format&fit=crop&w=300&h=300" 
              alt="Dates" 
              className="w-[120px] h-full object-cover"
            />
          </div>

        </div>

        {/* Bottom App Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-[#FCFAF5] border-t border-[#F0EBE1] flex justify-around items-center h-16 px-4 max-w-md mx-auto z-10">
          <NavItem icon={<Home className="w-5 h-5" />} label="Home" active={false} />
          <NavItem icon={<Moon className="w-5 h-5" />} label="Siam" active={true} />
          <NavItem icon={<BookOpen className="w-5 h-5" />} label="Duas" active={false} />
          <NavItem icon={<User className="w-5 h-5" />} label="Profile" active={false} />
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