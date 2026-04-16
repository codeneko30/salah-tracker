import  { useState } from 'react';
import { Menu, Share2, MapPin, AlertCircle, Info, Moon, Plus, Minus, Home, Settings, BookOpen, User } from 'lucide-react';

export default function RamadanTimetable() {
  const [moonAdjustment, setMoonAdjustment] = useState(true);
  const [dayOffset, setDayOffset] = useState(0);

  const timetable = [
    { day: '1', date: 'Feb 27', sehri: '5:04 AM', iftar: '6:02 PM', active: false },
    { day: '...', date: '...', sehri: '...', iftar: '...', active: false },
    { day: '28', date: 'Mar 26', sehri: '4:42 AM', iftar: '6:14 PM', active: false },
    { day: '29', date: 'Mar 27', sehri: '4:41 AM', iftar: '6:14 PM', active: true, label: 'TODAY', dayOfWeek: 'FRI' },
    { day: '30', date: 'Mar 28', sehri: '4:40 AM', iftar: '6:15 PM', active: false },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] font-sans flex justify-center">
      {/* Viewport container to maintain mobile constraints on desktop */}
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
        <div className="flex-1 px-5 pt-3 pb-28 space-y-7 overflow-y-auto">

          {/* Timetable Title Card */}
          <div className="relative bg-[#F4F1EA] rounded-[36px] p-6 h-[180px] flex flex-col justify-between overflow-hidden shadow-sm">
            {/* Decorative Overlay text letters */}
            <div className="absolute right-[-10px] top-[-10px] font-serif font-bold text-[130px] text-[#EAE4D9]/60 select-none leading-none z-0">
              RK
            </div>

            <div className="z-10 flex justify-between items-start">
              <div>
                <h2 className="text-[30px] font-serif font-bold text-[#202422] leading-tight">
                  Ramadan 2026 Timetable
                </h2>
                <div className="flex items-center space-x-1 mt-1">
                  <MapPin className="w-4 h-4 text-[#436850]" />
                  <span className="text-[13px] font-sans font-medium text-[#436850]">Dhaka, Bangladesh</span>
                </div>
              </div>
              <button className="bg-[#436850] p-2.5 rounded-full text-white shadow-sm hover:opacity-90">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#FCDFA2] rounded-full h-11 px-4 flex items-center space-x-2 z-10">
              <AlertCircle className="w-4 h-4 text-[#202422] fill-[#FCDFA2]" />
              <span className="text-[12px] font-sans font-bold text-[#202422]">
                Current Date: Friday, Mar 27 (Ramadan 29)
              </span>
            </div>
          </div>

          {/* Table Metrics */}
          <div>
            {/* Labels Grid */}
            <div className="grid grid-cols-4 text-center text-[10.5px] font-bold tracking-wider text-[#8B918C] pb-3 uppercase px-2">
              <div>DAY</div>
              <div>DATE</div>
              <div>SEHRI ENDS</div>
              <div>IFTAR</div>
            </div>

            <div className="w-full h-[1.5px] bg-[#EAE8E0] mb-2" />

            {/* List Rows */}
            <div className="space-y-1">
              {timetable.map((row, index) => {
                if (row.day === '...') {
                  return (
                    <div key={index} className="flex justify-center h-8 text-[#8B918C] font-bold">
                      ⋮
                    </div>
                  );
                }

                return (
                  <div
                    key={index}
                    className={`grid grid-cols-4 items-center text-center h-[64px] rounded-[24px] px-2 transition-all relative ${
                      row.active ? 'bg-[#E7EFE4] border-2 border-[#436850]' : ''
                    }`}
                  >
                    {/* Day Column */}
                    <div>
                      <span className={`text-[15px] font-bold font-sans ${row.active ? 'text-[#436850]' : 'text-[#8B918C]'}`}>
                        {row.day}
                      </span>
                      {row.active && (
                        <p className="text-[8.5px] font-bold text-[#436850] font-sans tracking-wide">TODAY</p>
                      )}
                    </div>

                    {/* Date Column */}
                    <div>
                      <span className={`text-[14px] font-bold font-sans text-[#202422]`}>
                        {row.date}
                      </span>
                      {row.active && (
                        <p className="text-[9px] font-bold text-[#8B918C] font-sans tracking-wide">FRI</p>
                      )}
                    </div>

                    {/* Sehri Ends Column */}
                    <div>
                      {row.active && <p className="text-[8.5px] font-bold text-[#436850] font-sans tracking-wide">ENDS</p>}
                      <span className={`text-[13.5px] font-bold font-sans ${row.active ? 'text-[#436850]' : 'text-[#202422]'}`}>
                        {row.sehri}
                      </span>
                    </div>

                    {/* Iftar Column */}
                    <div>
                      {row.active && <p className="text-[8.5px] font-bold text-[#8B775A] font-sans tracking-wide">START</p>}
                      <span className={`text-[13.5px] font-bold font-sans ${row.active ? 'text-[#8B775A]' : 'text-[#202422]'}`}>
                        {row.iftar}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Moon Sighting Adjustment Card */}
          <div className="bg-[#F4F1EA] rounded-[36px] p-6 space-y-4">
            <div className="flex items-center space-x-2.5">
              <Moon className="w-5 h-5 text-[#8B775A] fill-[#8B775A]" />
              <h3 className="font-serif font-bold text-[17px] text-[#202422]">Moon Sighting Adjustment</h3>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[13px] font-sans font-medium text-[#707571]">Adjust for local moon sighting</span>
              <button
                onClick={() => setMoonAdjustment(!moonAdjustment)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  moonAdjustment ? 'bg-[#436850]' : 'bg-[#C4C9C5]'
                }`}
              >
                <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  moonAdjustment ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Stepper Grid */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setDayOffset(dayOffset - 1)}
                className="h-12 flex-1 max-w-[120px] rounded-2xl bg-[#EAE4D9] flex items-center justify-center space-x-1.5 text-[#202422] hover:bg-[#DED8CC]"
              >
                <Minus className="w-4 h-4" />
                <span className="text-[12.5px] font-sans font-bold">-1 day</span>
              </button>

              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold font-sans text-[#8B918C] uppercase tracking-wider">OFFSET</span>
                <span className="text-[18px] font-sans font-bold text-[#202422]">{dayOffset}</span>
              </div>

              <button
                onClick={() => setDayOffset(dayOffset + 1)}
                className="h-12 flex-1 max-w-[120px] rounded-2xl bg-[#EAE4D9] flex items-center justify-center space-x-1.5 text-[#202422] hover:bg-[#DED8CC]"
              >
                <Plus className="w-4 h-4" />
                <span className="text-[12.5px] font-sans font-bold">+1 day</span>
              </button>
            </div>
          </div>

          {/* Bottom Disclaimer Banner */}
          <div className="bg-[#F4F1EA] rounded-[24px] p-5 flex space-x-3 border-l-4 border-[#8B775A]">
            <Info className="w-5 h-5 text-[#8B775A] flex-shrink-0 mt-0.5" />
            <p className="text-[11.5px] font-sans font-medium text-[#555B56] leading-relaxed">
              Sadaqatul Fitr for 2026 is determined by local authorities. Please consult your local mosque for official amounts and moon sighting confirmations.
            </p>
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


