



export default function TerraPrayer() {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#2b332f] text-[#d4e4d4] font-sans relative overflow-hidden px-4">
  
        {/* Main Content */}
        <div className="flex flex-col items-center -mt-6 md:-mt-12">
  
          {/* Logo */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-[#38423e] flex items-center justify-center mb-6 md:mb-8 shadow-lg border border-[#4a5650]">
            <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 fill-[#cfe3cf]">
              <path d="M20,48 L20,32 L24,32 L24,28 C24,25.8 25.8,24 28,24 C30.2,24 32,25.8 32,28 L32,32 L36,32 L36,48 L20,48 Z" />
              <path d="M44,48 L40,48 L40,40 L36,40 L36,36 C36,30 40,24 44,20 C48,24 52,30 52,36 L52,40 L48,40 L48,48 Z" />
              <rect x="16" y="48" width="36" height="4" rx="2" />
            </svg>
          </div>
  
          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-100 mb-3 tracking-tight text-center">
            Terra Prayer
          </h1>
  
          {/* Tagline */}
          <p className="text-xs sm:text-sm text-gray-500 tracking-wide font-light mb-14 md:mb-20 text-center max-w-xs sm:max-w-sm">
            Grounded in Faith, Rooted in Peace
          </p>
  
          {/* Loading Section */}
          <div className="mt-8 md:mt-16 flex flex-col items-center w-full max-w-xs">
  
            {/* Progress Line */}
            <div className="w-full h-[1px] bg-[#4a5650] relative">
              <div className="absolute left-1/2 -translate-x-1/2 w-12 sm:w-14 md:w-16 h-[2px] bg-[#76a67a] shadow-[0_0_8px_#76a67a]"></div>
            </div>
  
            {/* Text */}
            <span className="mt-4 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#7a8a7a]">
              Connecting
            </span>
          </div>
        </div>
  
        {/* Bottom Icons */}
        <div className="absolute bottom-8 sm:bottom-10 md:bottom-16 flex items-center space-x-8 sm:space-x-10 md:space-x-16 text-gray-500">
  
          {/* Leaf */}
          <svg className="w-5 h-5 sm:w-6 sm:h-6 opacity-70 hover:text-[#a8c5b5] transition-colors cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.77 10.6-11 11-1.5.12-2.5-.5-3.5-1.5.5 1.5 1.5 2.5 3.5 2.5 1.5 0 3.5-1 4.5-2.5 0 0-1.5 2.5-4 2.5z" />
            <path d="M11 20c-2.5-2-3-5-2-7" />
          </svg>
  
          {/* Moon */}
          <svg className="w-5 h-5 sm:w-6 sm:h-6 opacity-70 hover:text-[#a8c5b5] transition-colors cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
  
          {/* Castle */}
          <svg className="w-5 h-5 sm:w-6 sm:h-6 opacity-70 hover:text-[#a8c5b5] transition-colors cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 22h20" />
            <path d="M4 22v-9l5-5v-5h2v5" />
            <path d="M20 22v-9l-5-5v-5h-2v5" />
            <path d="M9 22v-4h6v4" />
            <path d="M9 8h6" />
            <path d="M6 13h12" />
          </svg>
  
        </div>
  
      </div>
    );
  }