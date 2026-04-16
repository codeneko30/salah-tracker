import  { useState } from 'react';
import { ChevronLeft, Play, Pause, Volume2, Home, Compass, BookOpen, Settings } from 'lucide-react';

export default function AzanSettings() {
  const [selectedVoice, setSelectedVoice] = useState(1);
  const [playingVoice, setPlayingVoice] = useState(null);

  const voices = [
    { id: 1, name: 'Sheikh Abdul Basit', sub: '(Makkah)' },
    { id: 2, name: 'Sheikh Ali Ahmed Mulla', sub: '(Madinah)' },
    { id: 3, name: 'Mishari Rashid Al-Afasy', sub: 'Full Azan Recitation' },
    { id: 4, name: 'Default beep', sub: 'Simple notification sound' },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#2D312E] flex justify-center">
      {/* Container to maintain mobile viewport on desktop */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">
        
        {/* Top App Bar */}
        <header className="flex items-center px-5 h-14 bg-[#FDFBF7] border-b border-[#F0EBE1] sticky top-0 z-10">
          <button className="text-[#436850] mr-4 hover:bg-gray-100 p-1 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[#436850] text-lg font-semibold font-serif">Settings</h1>
        </header>

        {/* Content Area */}
        <div className="flex-1 px-5 pt-8 pb-24 overflow-y-auto">
          
          {/* Page Heading */}
          <h2 className="text-3xl font-serif font-bold text-[#202422] mb-3">
            Choose Azan voice
          </h2>
          <p className="text-[#707571] text-[14.5px] leading-relaxed mb-7">
            Select the audio that will play for each prayer time notification.
          </p>

          {/* Voices List */}
          <div className="space-y-3 mb-8">
            {voices.map((voice) => {
              const isSelected = selectedVoice === voice.id;
              const isPlaying = playingVoice === voice.id;

              return (
                <div
                  key={voice.id}
                  onClick={() => setSelectedVoice(voice.id)}
                  className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all ${
                    isSelected ? 'bg-[#F4F1EA]' : 'bg-[#F7F5F0]'
                  } hover:bg-[#F0EEE6]`}
                >
                  <div className="flex items-center space-x-4">
                    {/* Custom Radio Button */}
                    <div className="flex items-center justify-center">
                      <div
                        className={`w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center transition-colors ${
                          isSelected ? 'border-[#436850]' : 'border-[#C2C7C3]'
                        }`}
                      >
                        {isSelected && <div className="w-[12px] h-[12px] rounded-full bg-[#436850]" />}
                      </div>
                    </div>

                    {/* Voice Text */}
                    <div>
                      <h3 className="font-serif font-bold text-[16px] text-[#202422]">
                        {voice.name}
                      </h3>
                      <span className="text-xs text-[#707571] font-sans">
                        {voice.sub}
                      </span>
                    </div>
                  </div>

                  {/* Play Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // prevent selecting the row
                      setPlayingVoice(isPlaying ? null : voice.id);
                    }}
                    className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
                      isPlaying || isSelected ? 'bg-[#436850] text-white' : 'bg-[#EAE8E0] text-[#436850]'
                    } hover:opacity-90`}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Preview Info Box */}
          <div className="bg-[#DFE7DD] rounded-3xl p-8 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-[#D1DDD0] rounded-full flex items-center justify-center mb-6">
              <Volume2 className="w-7 h-7 text-[#436850]" />
            </div>
            <p className="font-serif italic text-lg text-[#436850] mb-3">
              "Prayer is better than sleep"
            </p>
            <p className="text-[13.5px] text-[#555B56] leading-relaxed max-w-[240px]">
              You can preview each sound by tapping the play button before making your selection.
            </p>
          </div>
        </div>

        {/* Bottom Navigation */}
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