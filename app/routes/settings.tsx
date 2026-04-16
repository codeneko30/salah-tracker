import{ useState } from 'react';
import { 
  ChevronLeft, ChevronRight, Settings, MapPin, UtensilsCrossed, Palette, Info, 
  ExternalLink, Star, Share2, Compass, Home, BookOpen, Calendar
} from 'lucide-react';

export default function SettingsScreen() {
  const [fajrAzan, setFajrAzan] = useState(true);
  const [sehriAlert, setSehriAlert] = useState(15);
  const [iftarAlert, setIftarAlert] = useState(10);
  const [theme, setTheme] = useState('Light');
  const [fontSize, setFontSize] = useState('Med');

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] font-sans flex justify-center">
      {/* Mobile viewport wrapper */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">

        {/* Header */}
        <header className="flex items-center px-5 h-16 bg-[#FDFBF7] sticky top-0 z-10 border-b border-[#F0EBE1]">
          <button className="text-[#436850] mr-4 hover:bg-gray-100 p-1.5 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[#436850] text-lg font-bold font-serif">Settings</h1>
        </header>

        {/* Main Scrollable Content */}
        <div className="flex-1 px-5 pt-6 pb-28 space-y-7 overflow-y-auto">

          {/* 1. Prayer Settings */}
          <SectionHeader icon={<Settings className="w-5 h-5 text-[#436850]" />} title="Prayer Settings" />
          <div className="bg-[#F4F1EA] rounded-[24px] flex flex-col overflow-hidden">
            <SettingsItem title="Calculation Method" sub="Bangladesh Islamic Foundation" hasChevron />
            <SettingsItem title="Azan Audio" sub="Sheikh Abdul Basit" hasChevron />
            <SettingsItem 
              title="Fajr special Azan" 
              sub="Play specific morning melody" 
              isToggle 
              toggleValue={fajrAzan} 
              onToggle={setFajrAzan} 
            />
            <SettingsItem title="Prayer Notifications" hasChevron isLast />
          </div>

          {/* 2. Location */}
          <SectionHeader icon={<MapPin className="w-5 h-5 text-[#436850]" />} title="Location" />
          <div className="bg-[#F4F1EA] rounded-[24px] flex flex-col overflow-hidden">
            <SettingsItem 
              title="Location mode" 
              sub="GPS (automatic)" 
              rightElement={<Compass className="w-5 h-5 text-[#88A28E]" />} 
            />
            <SettingsItem title="Change city" hasChevron isLast />
          </div>

          {/* 3. Siam (Fasting) */}
          <SectionHeader icon={<UtensilsCrossed className="w-5 h-5 text-[#436850]" />} title="Siam" />
          <div className="bg-[#F4F1EA] rounded-[24px] flex flex-col overflow-hidden">
            <SettingsItem 
              title="Sehri alert" 
              sub="Before Sahur ends" 
              rightElement={
                <Stepper value={sehriAlert} onIncrement={() => setSehriAlert(sehriAlert + 5)} onDecrement={() => setSehriAlert(Math.max(0, sehriAlert - 5))} />
              } 
            />
            <SettingsItem 
              title="Iftar alert" 
              sub="Before Maghrib" 
              rightElement={
                <Stepper value={iftarAlert} onIncrement={() => setIftarAlert(iftarAlert + 5)} onDecrement={() => setIftarAlert(Math.max(0, iftarAlert - 5))} />
              } 
            />
            <SettingsItem 
              title="Adjust Ramadan start date" 
              rightElement={<Calendar className="w-5 h-5 text-[#8B918C]" />} 
              isLast 
            />
          </div>

          {/* 4. Appearance */}
          <SectionHeader icon={<Palette className="w-5 h-5 text-[#436850]" />} title="Appearance" />
          <div className="bg-[#F4F1EA] rounded-[24px] p-5 space-y-4">
            <div>
              <span className="text-sm font-bold text-[#202422]">Theme</span>
              <SegmentedControl options={['Light', 'Dark', 'System']} selected={theme} onSelect={setTheme} />
            </div>
            <div>
              <span className="text-sm font-bold text-[#202422]">Font size</span>
              <SegmentedControl options={['Small', 'Med', 'Large']} selected={fontSize} onSelect={setFontSize} />
            </div>
          </div>

          {/* 5. About */}
          <SectionHeader icon={<Info className="w-5 h-5 text-[#436850]" />} title="About" />
          <div className="bg-[#F4F1EA] rounded-[24px] flex flex-col overflow-hidden">
            <SettingsItem title="App version" rightElement={<span className="text-[12.5px] text-[#707571]">v1.0.2</span>} />
            <SettingsItem title="Privacy Policy" rightElement={<ExternalLink className="w-5 h-5 text-[#8B918C]" />} />
            <SettingsItem title="Rate the app" rightElement={<Star className="w-5 h-5 text-[#8B775A] fill-[#8B775A]" />} />
            <SettingsItem title="Share the app" rightElement={<Share2 className="w-5 h-5 text-[#436850]" />} isLast />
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

/* --- HELPER UI PIECES FOR SETTINGS --- */

function SectionHeader({ icon, title }) {
  return (
    <div className="flex items-center space-x-2">
      {icon}
      <h2 className="text-[17px] font-serif font-bold text-[#202422]">{title}</h2>
    </div>
  );
}

function SettingsItem({ title, sub, hasChevron, isToggle, toggleValue, onToggle, rightElement, isLast }) {
  return (
    <div className="relative">
      <div className="flex items-center justify-between min-h-[72px] px-5 py-2 cursor-pointer hover:bg-[#F1EEE6] transition-colors">
        <div className="flex flex-col justify-center">
          <h4 className="font-semibold text-[14.5px] text-[#202422] font-sans">{title}</h4>
          {sub && <p className="text-[11.5px] text-[#707571] mt-0.5 font-sans">{sub}</p>}
        </div>

        {hasChevron && <ChevronRight className="w-5 h-5 text-[#8B918C]" />}

        {isToggle && (
          <button
            onClick={() => onToggle(!toggleValue)}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              toggleValue ? 'bg-[#436850]' : 'bg-[#C4C9C5]'
            }`}
          >
            <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
              toggleValue ? 'translate-x-5' : 'translate-x-0'
            }`} />
          </button>
        )}

        {rightElement && <div>{rightElement}</div>}
      </div>
      {!isLast && <div className="absolute left-5 right-5 bottom-0 h-[1px] bg-[#EAE3D5]" />}
    </div>
  );
}

function Stepper({ value, onIncrement, onDecrement }) {
  return (
    <div className="flex items-center bg-[#EAE4D9] h-10 rounded-full px-3 space-x-3">
      <button onClick={onDecrement} className="text-[#555B56] font-bold text-base">-</button>
      <span className="text-[13px] font-bold text-[#202422] font-sans">{value} mins</span>
      <button onClick={onIncrement} className="text-[#555B56] font-bold text-base">+</button>
    </div>
  );
}

function SegmentedControl({ options, selected, onSelect }) {
  return (
    <div className="flex bg-[#EAE4D9] rounded-2xl h-11 p-1 mt-2">
      {options.map((option) => {
        const isActive = selected === option;
        return (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`flex-1 h-full rounded-xl text-[13px] font-semibold tracking-wide transition-all ${
              isActive ? 'bg-[#436850] text-white shadow-sm' : 'text-[#707571]'
            }`}
          >
            {option}
          </button>
        );
      })}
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