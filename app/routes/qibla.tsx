const NAV_ITEMS = [
  { id: "prayer", label: "Prayer", icon: PrayerIcon },
  { id: "qibla", label: "Qibla", icon: QiblaIcon },
  { id: "siam", label: "Siam", icon: SiamIcon },
  { id: "reminders", label: "Reminders", icon: BellIcon },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

function PrayerIcon({ size = 22, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}
function QiblaIcon({ size = 22, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
function SiamIcon({ size = 22, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  );
}
function BellIcon({ size = 22, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  );
}
function SettingsIcon({ size = 22, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  );
}
function LocationPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3a7a5c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function TargetIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3a7a5c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a5a5a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function Compass() {
  const needleAngle = 287;
  const qiblaAngle = needleAngle - 90;

  return (
    <div className="relative flex items-center justify-center" style={{ width: 240, height: 240 }}>
      {/* Outer ring */}
      <div
        className="absolute rounded-full flex items-center justify-center"
        style={{
          width: 240,
          height: 240,
          background: "linear-gradient(145deg, #e8e4dc, #f5f2ec)",
          boxShadow: "8px 8px 20px #c8c4bc, -8px -8px 20px #ffffff",
        }}
      >
        {/* Inner face */}
        <div
          className="rounded-full flex items-center justify-center"
          style={{
            width: 200,
            height: 200,
            background: "linear-gradient(145deg, #f0ece4, #faf8f4)",
            boxShadow: "inset 4px 4px 12px #c8c4bc, inset -4px -4px 12px #ffffff",
          }}
        >
          {/* Cardinal direction labels */}
          <div className="absolute" style={{ top: 24, left: "50%", transform: "translateX(-50%)" }}><span style={{ fontSize: 13, fontWeight: 600, color: "#8a8070", fontFamily: "Georgia, serif", letterSpacing: 1 }}>N</span></div>
          <div className="absolute" style={{ bottom: 24, left: "50%", transform: "translateX(-50%)" }}><span style={{ fontSize: 11, fontWeight: 500, color: "#b0a898" }}>S</span></div>
          <div className="absolute" style={{ left: 22, top: "50%", transform: "translateY(-50%)" }}><span style={{ fontSize: 11, fontWeight: 500, color: "#b0a898" }}>W</span></div>
          <div className="absolute" style={{ right: 22, top: "50%", transform: "translateY(-50%)" }}><span style={{ fontSize: 11, fontWeight: 500, color: "#b0a898" }}>E</span></div>

          {/* Tick marks */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                width: i % 3 === 0 ? 2 : 1,
                height: i % 3 === 0 ? 10 : 6,
                background: i % 3 === 0 ? "#a09888" : "#c8c0b4",
                top: "50%",
                left: "50%",
                borderRadius: 1,
                transformOrigin: "0 -78px",
                transform: `translate(-50%, 78px) rotate(${i * 30}deg)`,
              }}
            />
          ))}

          {/* Center dot */}
          <div className="absolute rounded-full z-10" style={{ width: 10, height: 10, background: "#6a8c6a", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />

          {/* Qibla needle */}
          <div className="absolute w-full h-full top-0 left-0" style={{ transform: `rotate(${qiblaAngle}deg)` }}>
            <div style={{ position: "absolute", left: "50%", top: "50%", width: 6, height: 70, transform: "translateX(-50%) translateY(-100%)", borderRadius: "3px 3px 0 0", background: "linear-gradient(to top, #4a8a5a, #3a7a5c)" }} />
          </div>

          {/* North needle */}
          <div className="absolute w-full h-full top-0 left-0">
            <div style={{ position: "absolute", left: "50%", top: "50%", width: 5, height: 55, transform: "translateX(-50%) translateY(-100%)", borderRadius: "3px 3px 0 0", background: "linear-gradient(to top, #c0392b, #e74c3c)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TerraPrayer() {
  return (
    <div className="flex justify-center items-start min-h-screen" style={{ background: "#f0ece4", fontFamily: "'Georgia', serif" }}>
      <div className="relative flex flex-col" style={{ width: "100%", maxWidth: 390, minHeight: "100vh", background: "#f5f2ec", overflow: "hidden" }}>
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 pt-12 pb-2">
          <div className="flex items-center gap-1.5">
            <LocationPinIcon />
            <span style={{ color: "#3a7a5c", fontWeight: 600, fontSize: 15, letterSpacing: 0.3 }}>Terra Prayer</span>
          </div>
          <div className="rounded-lg flex items-center justify-center" style={{ width: 38, height: 38, background: "#e8e4dc", border: "1px solid #d8d4cc" }}>
            <UserIcon />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mt-6 mb-1">
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "#2c2c28", letterSpacing: -0.5, margin: 0 }}>Makkah Direction</h1>
          <div className="flex items-center justify-center gap-1 mt-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#7a7060" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
            <span style={{ fontSize: 13, color: "#7a7060" }}>London, United Kingdom</span>
          </div>
        </div>

        {/* Compass */}
        <div className="flex justify-center mt-8 mb-6">
          <Compass />
        </div>

        {/* Bearing + Distance cards */}
        <div className="flex gap-3 mx-5">
          <div className="flex-1 rounded-2xl px-5 py-4" style={{ background: "#edeae2", border: "1px solid #dcd8d0" }}>
            <p style={{ fontSize: 11, letterSpacing: 1.5, color: "#9a9080", fontFamily: "sans-serif", marginBottom: 4 }}>BEARING</p>
            <p style={{ fontSize: 28, fontWeight: 700, color: "#3a7a5c", margin: 0 }}>287°</p>
            <p style={{ fontSize: 18, fontWeight: 600, color: "#3a7a5c", margin: 0 }}>NW</p>
          </div>
          <div className="flex-1 rounded-2xl px-5 py-4" style={{ background: "#edeae2", border: "1px solid #dcd8d0" }}>
            <p style={{ fontSize: 11, letterSpacing: 1.5, color: "#9a9080", fontFamily: "sans-serif", marginBottom: 4 }}>DISTANCE</p>
            <div className="flex items-baseline gap-1">
              <span style={{ fontSize: 28, fontWeight: 700, color: "#3a7a5c" }}>4,785</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: "#3a7a5c" }}>km</span>
            </div>
          </div>
        </div>

        {/* Compass Accuracy */}
        <div className="flex items-center justify-between mx-5 mt-3 rounded-2xl px-4 py-3" style={{ background: "#edeae2", border: "1px solid #dcd8d0" }}>
          <div className="flex items-center gap-3">
            <TargetIcon />
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#2c2c28", margin: 0 }}>Compass Accuracy</p>
              <p style={{ fontSize: 11, color: "#9a9080", margin: 0 }}>Calibrated &amp; High Precision</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="rounded-full" style={{ width: 8, height: 8, background: "#3a9a5c" }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: "#3a9a5c" }}>ACTIVE</span>
          </div>
        </div>

        {/* Quote */}
        <div className="mx-5 mt-4">
          <p style={{ fontSize: 12.5, color: "#8a8070", lineHeight: 1.6, fontStyle: "italic", textAlign: "center" }}>
            "Hold your phone horizontally and away from metal objects for the most accurate reading."
          </p>
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Bottom Nav (static) */}
        <div className="flex items-center justify-around px-2 py-3 " style={{ background: "#f0ece4", borderTop: "1px solid #dcd8d0", paddingBottom: "env(safe-area-inset-bottom, 12px)" }}>
          {NAV_ITEMS.map(({ label, icon: Icon }, idx) => {
            const active = label === "Qibla"; // keep Qibla active by default
            return (
              <div key={idx} className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl" style={{ minWidth: 52, background: active ? "#3a7a5c" : "transparent" }}>
                <Icon size={20} color={active ? "#ffffff" : "#9a9080"} />
                <span style={{ fontSize: 10, fontFamily: "sans-serif", fontWeight: active ? 600 : 400, color: active ? "#3a7a5c" : "#9a9080", letterSpacing: 0.2 }}>{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}