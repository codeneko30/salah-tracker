import { Menu, Search, Share2, Lightbulb, Clock, ArrowRight, Home, Moon, BookOpen, User } from 'lucide-react';

export default function IftarDua() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] font-sans flex justify-center">
      {/* Mobile viewport container */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">

        {/* Header */}
        <header className="flex items-center justify-between px-5 h-14 bg-[#FDFBF7] sticky top-0 z-10">
          <button className="text-[#436850] hover:bg-gray-100 p-1 rounded-full transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-[#436850] text-lg font-bold font-serif">Iftar Dua</h1>
          <div className="flex items-center space-x-3">
            <button className="text-[#707571] hover:bg-gray-100 p-1 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100"
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover border border-gray-200"
            />
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 px-5 py-6 space-y-6 overflow-y-auto pb-24">

          {/* Sizing and Share Actions */}
          <div className="flex justify-between items-center bg-[#F4F1EA] h-12 rounded-2xl px-4">
            <div className="flex items-center space-x-6">
              <button className="text-[#555B56] font-semibold text-sm hover:text-black">A-</button>
              <button className="text-[#555B56] font-semibold text-sm hover:text-black">A+</button>
            </div>
            <button className="flex items-center bg-[#436850] text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-sm hover:opacity-90">
              <Share2 className="w-3.5 h-3.5 mr-1.5 fill-current" />
              Share
            </button>
          </div>

          {/* Dua Card */}
          <div className="bg-[#F4F1EA] rounded-[2.5rem] p-8 flex flex-col items-center text-center">
            {/* Arabic Text */}
            <p className="font-serif text-[26px] font-medium text-[#202422] leading-[2.2] mb-6" dir="rtl">
              اَللّٰهُمَّ اِنِّى لَكَ صُمْتُ وَبِكَ اٰمَنْتُ وَعَلَى رِزْقِكَ اَفْطَرْتُ
            </p>

            <div className="w-24 h-[1.5px] bg-[#D6D0C2] mb-7"></div>

            {/* Transliteration */}
            <p className="font-serif italic text-sm text-[#555B56] leading-relaxed mb-6">
              Allahumma inni laka sumtu, wa bika amantu, wa 'ala rizqika aftartu.
            </p>

            {/* English Translation */}
            <p className="font-serif text-[14.5px] text-[#2D312E] leading-relaxed font-medium">
              O Allah! I fasted for You and I believe in You and I break my fast with Your sustenance.
            </p>
          </div>

          {/* Sunnah Info Box */}
          <div className="bg-[#F1E9DC] rounded-3xl p-5 flex space-x-3.5">
            <div className="flex-shrink-0 mt-0.5">
              <Lightbulb className="w-5 h-5 text-[#857154]" />
            </div>
            <p className="text-[13px] text-[#554734] leading-relaxed font-sans">
              <span className="font-semibold text-[#554734]">Sunnah:</span> It is recommended to recite this dua immediately before or while breaking the fast. The Prophet (PBUH) would often say "The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills."
            </p>
          </div>

          {/* Navigation Link */}
          <button className="flex items-center justify-center space-x-1.5 w-full text-[#436850] font-semibold text-[15px] py-1 hover:underline">
            <span>View Sehri Dua</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Bottom Time Cards grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Left Card: Time Remaining */}
            <div className="bg-[#F4F1EA] rounded-[2rem] p-5 h-[104px] flex flex-col justify-between relative">
              <Clock className="w-5 h-5 text-[#8B918C] absolute top-4 right-4" />
              <div className="mt-1">
                <span className="text-[10px] tracking-wider font-semibold text-[#707571] font-sans">TIME REMAINING</span>
                <p className="text-[21px] font-serif font-bold text-[#436850] mt-1">02:45:12</p>
              </div>
            </div>

            {/* Right Card: Sunset */}
            <div className="bg-[#F4F1EA] rounded-[2rem] p-5 h-[104px] flex flex-col justify-between">
              <div className="mt-1 flex flex-col justify-between h-full">
                <div>
                  <span className="text-[10px] tracking-wider font-semibold text-[#707571] font-sans">SUNSET</span>
                  <p className="text-[10px] font-semibold text-[#707571] font-sans">(MAGHRIB)</p>
                </div>
                <p className="text-[21px] font-serif font-bold text-[#436850]">6:42 PM</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-[#FCFAF5] border-t border-[#F0EBE1] flex justify-around items-center h-16 px-4 max-w-md mx-auto z-10">
          <NavItem icon={<Home className="w-5 h-5" />} label="Home" active={false} />
          <NavItem icon={<Moon className="w-5 h-5" />} label="Siam" active={false} />
          <NavItem icon={<BookOpen className="w-5 h-5" />} label="Duas" active={true} />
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
          <div className="bg-[#E4EDE2] w-14 h-8 rounded-full flex items-center justify-center absolute top-1.5">
            <span className="text-[#436850]">{icon}</span>
          </div>
          <span className="text-[11px] font-medium text-[#436850] absolute bottom-1.5">
            {label}
          </span>
        </>
      ) : (
        <>
          <span className="text-[#8B918C] mb-0.5">{icon}</span>
          <span className="text-[11px] font-medium text-[#8B918C]">{label}</span>
        </>
      )}
    </div>
  );
}