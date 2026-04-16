import { MapPin, Share2, ChevronLeft, ChevronRight, Home, Calendar, Compass, Settings } from 'lucide-react';

export default function CalendarScreen() {
  const prayerTimes = [
    { date: '27 Fri', hijri: '27 Ram', fajr: '04:52', dhuhr: '12:15', asr: '15:42', maghrib: '18:22', isha: '19:35' },
    { date: '28 Sat', hijri: '28 Ram', fajr: '04:50', dhuhr: '12:15', asr: '15:43', maghrib: '18:23', isha: '19:37' },
    { date: '29 Sun', hijri: '29 Ram', fajr: '04:48', dhuhr: '12:14', asr: '15:44', maghrib: '18:24', isha: '19:38', active: true },
    { date: '30 Mon', hijri: '30 Ram', fajr: '04:46', dhuhr: '12:14', asr: '15:45', maghrib: '18:26', isha: '19:40' },
    { date: '31 Tue', hijri: '01 Shw', fajr: '04:44', dhuhr: '12:14', asr: '15:46', maghrib: '18:27', isha: '19:42' },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#202422] font-sans flex justify-center">
      {/* Mobile viewport container */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">

        {/* Header */}
        <header className="flex items-center justify-between px-5 h-16 bg-[#FDFBF7] sticky top-0 z-10">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-[#436850]" />
            <span className="text-[#436850] text-base font-bold font-serif">Terra Prayer</span>
          </div>
          <button className="text-[#8B918C] hover:bg-gray-100 p-1.5 rounded-full transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </header>

        {/* Content Area */}
        <div className="flex-1 px-5 pt-4 pb-28 space-y-7 overflow-y-auto">

          {/* Month Selector Banner */}
          <div className="bg-[#F4F1EA] h-20 rounded-[28px] flex items-center justify-between px-6">
            <button className="text-[#8B918C] hover:text-[#202422]">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <h2 className="text-xl font-serif font-bold text-[#202422]">March 2026</h2>
              <p className="text-[11px] text-[#8B918C] mt-0.5 font-sans">Ramadan — Shawwal 1447</p>
            </div>
            <button className="text-[#8B918C] hover:text-[#202422]">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Prayer Timetable */}
          <div>
            {/* Table Header */}
            <div className="grid grid-cols-6 text-center text-[10px] font-semibold tracking-wider text-[#8B918C] pb-3 px-1">
              <div className="text-left pl-2">DATE</div>
              <div>FAJR</div>
              <div>DHUHR</div>
              <div>ASR</div>
              <div>MAGHRIB</div>
              <div>ISHA</div>
            </div>

            <div className="w-full h-[1px] bg-[#EAE8E0] mb-1"></div>

            {/* Table Rows */}
            <div className="space-y-1">
              {prayerTimes.map((row, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-6 items-center text-center h-[64px] rounded-2xl relative ${row.active ? 'bg-[#E7EFE4]' : ''
                    }`}
                >
                  {/* Left Active border pill indicator */}
                  {row.active && (
                    <div className="absolute left-0 top-3 bottom-3 w-[3px] bg-[#436850] rounded-r-full" />
                  )}

                  <div className="text-left pl-2">
                    <p className={`font-serif text-[14.5px] font-bold ${row.active ? 'text-[#436850]' : 'text-[#202422]'}`}>
                      {row.date}
                    </p>
                    <p className="text-[10px] text-[#8B918C] mt-0.5 font-sans">{row.hijri}</p>
                  </div>

                  <div className={`text-[13.5px] font-semibold ${row.active ? 'text-[#436850]' : 'text-[#202422]'}`}>{row.fajr}</div>
                  <div className={`text-[13.5px] font-semibold ${row.active ? 'text-[#436850]' : 'text-[#202422]'}`}>{row.dhuhr}</div>
                  <div className={`text-[13.5px] font-semibold ${row.active ? 'text-[#436850]' : 'text-[#202422]'}`}>{row.asr}</div>
                  <div className={`text-[13.5px] font-semibold ${row.active ? 'text-[#436850]' : 'text-[#202422]'}`}>{row.maghrib}</div>
                  <div className={`text-[13.5px] font-semibold ${row.active ? 'text-[#436850]' : 'text-[#202422]'}`}>{row.isha}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Highlight Card */}
          <div className="relative bg-[#4A775C] rounded-[32px] p-6 h-[146px] overflow-hidden flex flex-col justify-between">
            {/* Background vector curve/leaf style overlay */}
            <div className="absolute bottom-[-20px] right-[-20px] w-32 h-32 bg-[#426951] rounded-full filter blur-xl opacity-30"></div>
            <div className="absolute bottom-[-10px] right-[-10px] w-24 h-24 bg-[#57856A] rounded-tl-[40px] rounded-br-[32px]"></div>

            <div>
              <span className="text-[11px] font-semibold tracking-wider text-[#CFE4D6] font-sans">
                UPCOMING HIGHLIGHT
              </span>
              <h3 className="font-serif font-bold text-xl text-white mt-1.5">
                Eid al-Fitr 1447
              </h3>
            </div>

            <p className="text-[12.5px] text-[#CFE4D6] leading-relaxed max-w-[260px] font-sans z-10">
              Expected Tuesday, March 31. May your fasts be accepted.
            </p>
          </div>

        </div>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-[#FCFAF5] border-t border-[#F0EBE1] flex justify-around items-center h-16 px-4 max-w-md mx-auto z-10">
          <NavItem icon={<Home className="w-5 h-5" />} label="Home" active={false} />
          <NavItem icon={<Calendar className="w-5 h-5" />} label="Calendar" active={true} />
          <NavItem icon={<Compass className="w-5 h-5" />} label="Qibla" active={false} />
          <NavItem icon={<Settings className="w-5 h-5" />} label="Settings" active={false} />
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
          <div className="bg-[#DFE7DD] w-16 h-9 rounded-2xl flex items-center justify-center absolute top-1.5">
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