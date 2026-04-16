import { Menu, Share2, Bookmark, ArrowRight, Home, Moon, BookOpen, User } from 'lucide-react';

export default function SehriDuaScreen() {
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

        {/* Content Area */}
        <div className="flex-1 px-5 pt-4 pb-28 space-y-7 overflow-y-auto">

          {/* Heading Section */}
          <div className="text-center">
            <span className="text-[10px] font-bold tracking-widest text-[#8B775A] font-sans uppercase">
              Essential Dua
            </span>
            <h2 className="text-[28px] font-serif font-bold text-[#202422] mt-1">
              Sehri Dua
            </h2>
            <div className="w-12 h-[3px] bg-[#89B094] mx-auto mt-2 rounded-full"></div>
          </div>

          {/* Card 1: Main Dua */}
          <div className="bg-[#F4F1EA] rounded-[40px] p-7 flex flex-col items-center text-center">
            
            {/* Font Sizer buttons */}
            <div className="w-full flex justify-end space-x-2 mb-2">
              <button className="w-9 h-9 border border-[#C2C7C3] rounded-full flex items-center justify-center text-[13px] font-medium text-[#707571] bg-white/50">A-</button>
              <button className="w-9 h-9 border border-[#C2C7C3] rounded-full flex items-center justify-center text-[13px] font-medium text-[#707571] bg-white/50">A+</button>
            </div>

            {/* Arabic Text */}
            <p className="font-serif text-[26px] font-bold text-[#436850] leading-[2.1] mb-6" dir="rtl">
              وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ
            </p>

            {/* Transliteration */}
            <p className="font-serif italic text-[14.5px] text-[#555B56] leading-relaxed mb-6">
              Wa bi-sawmi ghadin nawaytu min shahri Ramadan
            </p>

            <div className="w-full h-[1px] bg-[#EAE3D5] mb-6"></div>

            {/* English Translation */}
            <p className="font-serif text-[15px] font-medium text-[#202422] leading-relaxed mb-8 max-w-[280px]">
              "I intend to keep the fast tomorrow for the month of Ramadan."
            </p>

            {/* Action Buttons */}
            <div className="w-full space-y-3">
              <button className="w-full h-[54px] bg-[#497A5B] hover:bg-[#3E684D] text-white rounded-2xl font-bold text-sm tracking-wide flex items-center justify-center shadow-sm transition-colors">
                <Share2 className="w-5 h-5 mr-2 stroke-[2.5px]" />
                Share as Image
              </button>
              <button className="w-full h-[54px] bg-[#E6E2D8] hover:bg-[#DED9CE] text-[#3A3F3B] rounded-2xl font-bold text-sm tracking-wide flex items-center justify-center transition-colors">
                <Bookmark className="w-5 h-5 mr-2 stroke-[2.5px]" />
                Save to Favorites
              </button>
            </div>
          </div>

          {/* Card 2: Hadith Quote with Background Image */}
          <div 
            className="relative h-[195px] rounded-[36px] overflow-hidden flex items-center justify-center p-8 text-center bg-cover bg-center shadow-md"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80")' }}
          >
            {/* Gradient Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent" />

            <div className="z-10 text-white max-w-[320px]">
              <p className="font-serif italic text-[15px] font-medium leading-relaxed drop-shadow-lg">
                "Fasting is a shield, it will protect you from the hellfire and prevent you from sins"
              </p>
            </div>
          </div>

          {/* View Iftar Link */}
          <div className="flex justify-center pb-2">
            <button className="flex items-center text-[#436850] font-serif font-bold text-lg hover:underline transition-all">
              <span>View Iftar Dua</span>
              <ArrowRight className="w-5 h-5 ml-1.5 stroke-[2.5px]" />
            </button>
          </div>

        </div>

        {/* Bottom App Navigation */}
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