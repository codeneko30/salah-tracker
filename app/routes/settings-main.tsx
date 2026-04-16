import  { useState } from 'react';
import { 
  MapPin, Clock, SlidersHorizontal, Navigation, Map, Moon, 
  Languages, Info, Heart, LogOut, Compass, Bell, Settings, Home 
} from 'lucide-react';

export default function SettingsScreen() {
  const [autoLocation, setAutoLocation] = useState(true);
  const [suhoorReminders, setSuhoorReminders] = useState(true);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] font-sans flex justify-center">
      {/* Viewport container for mobile simulation on desktop */}
      <div className="w-full max-w-md bg-[#FDFBF7] relative min-h-screen flex flex-col shadow-sm">

        {/* Header */}
        <header className="flex items-center justify-between px-5 h-16 bg-[#FDFBF7] sticky top-0 z-10">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-[#436850]" />
            <span className="text-[#436850] text-base font-bold font-serif">Terra Prayer</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100"
            alt="Profile"
            className="w-10 h-10 rounded-xl object-cover bg-[#1E2B2B]"
          />
        </header>

        {/* Content Area */}
        <div className="flex-1 px-5 pt-4 pb-28 overflow-y-auto space-y-7">

          {/* Centered Large Profile Icon & Header */}
          <div className="flex flex-col items-center justify-center pt-2">
            <div className="w-16 h-16 bg-[#F1E9DC] rounded-full flex items-center justify-center mb-4">
              <div className="w-8 h-8 rounded-full border-2 border-[#436850] flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-[#436850] rounded-full mt-[-6px]" />
                <div className="w-5 h-2.5 bg-[#436850] rounded-t-full absolute mt-[10px]" />
              </div>
            </div>
            <h1 className="text-2xl font-serif font-bold text-[#202422]">Settings</h1>
            <p className="text-[#707571] text-[13px] mt-1 font-sans">
              Personalize your spiritual journey
            </p>
          </div>

          {/* Section: Prayer Settings */}
          <SettingsSection title="PRAYER SETTINGS">
            <SettingsItem 
              icon={<Clock className="w-5 h-5 text-[#436850]" />} 
              title="Calculation Method" 
              sub="Muslim World League (MWL)" 
              hasChevron 
            />
            <SettingsItem 
              icon={<SlidersHorizontal className="w-5 h-5 text-[#436850]" />} 
              title="Asr Calculation" 
              sub="Shafi'i, Maliki, Hanbali" 
              hasChevron 
              isLast 
            />
          </SettingsSection>

          {/* Section: Location */}
          <SettingsSection title="LOCATION">
            <SettingsItem 
              icon={<Navigation className="w-5 h-5 text-[#436850]" />} 
              title="Automatic Location" 
              sub="Update based on GPS" 
              isToggle 
              toggleValue={autoLocation} 
              onToggle={setAutoLocation} 
            />
            <SettingsItem 
              icon={<Map className="w-5 h-5 text-[#436850]" />} 
              title="City" 
              sub="London, United Kingdom" 
              hasChevron 
              isLast 
            />
          </SettingsSection>

          {/* Section: Siam */}
          <SettingsSection title="SIAM (FASTING)">
            <SettingsItem 
              icon={<Moon className="w-5 h-5 text-[#436850]" />} 
              title="Suhoor Reminders" 
              sub="30 minutes before Fajr" 
              isToggle 
              toggleValue={suhoorReminders} 
              onToggle={setSuhoorReminders} 
              isLast 
            />
          </SettingsSection>

          {/* Section: Appearance */}
          <SettingsSection title="APPEARANCE">
            <SettingsItem 
              icon={<Moon className="w-5 h-5 text-[#436850]" />} 
              title="Theme" 
              sub="Light (System Default)" 
              hasChevron 
            />
            <SettingsItem 
              icon={<Languages className="w-5 h-5 text-[#436850]" />} 
              title="Language" 
              sub="English" 
              hasChevron 
              isLast 
            />
          </SettingsSection>

          {/* Section: About */}
          <SettingsSection title="ABOUT">
            <SettingsItem 
              icon={<Info className="w-5 h-5 text-[#436850]" />} 
              title="Version" 
              sub="2.4.0 (Terra Green Build)" 
            />
            <SettingsItem 
              icon={<Heart className="w-5 h-5 text-[#436850]" />} 
              title="Support Our Mission" 
              sub="Help us keep Terra ad-free" 
              hasChevron 
              isLast 
            />
          </SettingsSection>

          {/* Sign Out Button */}
          <div className="pt-2">
            <button className="w-full h-[54px] border border-[#EAE4D7] rounded-[28px] flex items-center justify-center text-[#C15443] font-semibold text-base hover:bg-red-50/50 transition-colors">
              <LogOut className="w-5 h-5 mr-2 stroke-[2.5px]" />
              Sign Out
            </button>
          </div>

          {/* Footer Text */}
          <div className="text-center pb-4">
            <span className="text-[11px] text-[#8B918C] font-sans">
              Made with mindfulness by the Terra Team
            </span>
          </div>
        </div>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-[#FCFAF5] border-t border-[#F0EBE1] flex justify-around items-center h-16 px-4 max-w-md mx-auto z-10">
          <NavItem icon={<Home className="w-5 h-5" />} label="Prayer" active={false} />
          <NavItem icon={<Compass className="w-5 h-5" />} label="Qibla" active={false} />
          <NavItem icon={<Moon className="w-5 h-5" />} label="Siam" active={false} />
          <NavItem icon={<Bell className="w-5 h-5" />} label="Reminders" active={false} />
          <NavItem icon={<Settings className="w-5 h-5" />} label="Settings" active={true} />
        </nav>
      </div>
    </div>
  );
}

/* Helper Components to retain accurate UI Structure & Sizing */

function SettingsSection({ title, children }) {
  return (
    <div className="space-y-2">
      <h3 className="text-[11px] font-bold tracking-wider text-[#5A7C64] font-sans px-1">
        {title}
      </h3>
      <div className="bg-[#F4F1EA] rounded-[24px] flex flex-col overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function SettingsItem({ icon, title, sub, hasChevron, isToggle, toggleValue, onToggle, isLast }) {
  return (
    <div className="relative">
      <div className="flex items-center justify-between h-[74px] px-4 cursor-pointer hover:bg-[#F1EEE6] transition-colors">
        <div className="flex items-center space-x-3.5">
          <div className="w-11 h-11 bg-[#DFE6DE] rounded-2xl flex items-center justify-center flex-shrink-0">
            {icon}
          </div>
          <div>
            <h4 className="font-semibold text-[14.5px] text-[#202422] font-sans">
              {title}
            </h4>
            <p className="text-[11.5px] text-[#707571] mt-0.5 font-sans">
              {sub}
            </p>
          </div>
        </div>

        {hasChevron && (
          <span className="text-[#8B918C] text-sm font-bold">&gt;</span>
        )}

        {isToggle && (
          <button
            onClick={() => onToggle(!toggleValue)}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              toggleValue ? 'bg-[#436850]' : 'bg-[#C4C9C5]'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                toggleValue ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        )}
      </div>
      {!isLast && <div className="absolute left-16 right-4 bottom-0 h-[1px] bg-[#EAE3D5]" />}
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