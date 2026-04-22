import { useState, useEffect } from "react";

/* ══════════════════════════════════════════════
   SHARED CONSTANTS
══════════════════════════════════════════════ */
export const NAV_LINKS = ["Dashboard", "Bearcat Bio", "Tasks", "Grades", "Program Resources"];

export const SIDE_NAV = [
  { icon: "fa-th-large",       label: "Dashboard" },
  { icon: "fa-id-card",        label: "Bearcat Bio" },
  { icon: "fa-tasks",          label: "Tasks" },
  { icon: "fa-dollar-sign",    label: "Finances" },
  { icon: "fa-book-open",      label: "Courses" },
  { icon: "fa-chart-bar",      label: "Grades" },
  { icon: "fa-tools",          label: "Student Tools" },
  { icon: "fa-calendar",       label: "Calendar" },
  { icon: "fa-map-marker-alt", label: "Maps & Directions" },
  { icon: "fa-user-friends",   label: "Delegated Access" },
];

/* ══════════════════════════════════════════════
   TOP BAR
══════════════════════════════════════════════ */
export function TopBar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-[#1a1a1a] text-white h-11 px-4">
      <div className="flex items-center gap-2.5">
        <div className="w-[30px] h-[30px] bg-[#C8102E] rounded flex items-center justify-center text-white text-sm font-bold">
          ✥
        </div>
        <i className="fa fa-home text-gray-400 text-base" />
        <span className="text-[15px] font-semibold tracking-wide">Bearcat Portal</span>
      </div>
      <div className="flex items-center gap-3.5">
        <i className="fa fa-user-circle text-gray-400 text-lg cursor-pointer hover:text-white transition-colors" />
        <i className="fa fa-bars text-gray-400 text-lg cursor-pointer hover:text-white transition-colors" />
      </div>
    </header>
  );
}

/* ══════════════════════════════════════════════
   SUCCESS BANNER
══════════════════════════════════════════════ */
export function SuccessBanner({ onClose, visible }) {
  if (!visible) return null;
  return (
    <div className="flex items-center gap-2.5 bg-[#C8102E] text-white text-[13px] px-4 py-2">
      <span className="bg-white text-[#C8102E] rounded-full w-5 h-5 flex items-center justify-center text-[11px] flex-shrink-0">
        <i className="fa fa-check" />
      </span>
      <span>You have successfully signed in to University of Cincinnati as Keshav Sharma.</span>
      <button
        onClick={onClose}
        className="ml-auto bg-transparent border-none text-white opacity-80 hover:opacity-100 text-sm cursor-pointer"
      >
        <i className="fa fa-times" />
      </button>
    </div>
  );
}

/* ══════════════════════════════════════════════
   SECONDARY NAV
══════════════════════════════════════════════ */
export function SecondaryNav({ activePage, onNavigate }) {
  return (
    <nav className="flex items-center bg-[#C8102E] text-white h-[42px] px-4 gap-8">
      <span className="text-[13px] font-semibold whitespace-nowrap">Welcome Keshav Sharma!</span>
      <ul className="flex flex-1 gap-0.5">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <button
              onClick={() => onNavigate(link)}
              className={`text-white text-[13px] px-3 h-[42px] flex items-center border-b-[3px] transition-all cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0
                ${activePage === link
                  ? "bg-black/15 border-b-white"
                  : "border-b-transparent hover:bg-black/15 hover:border-b-white"
                }`}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3.5 text-white/85">
        {["fa-envelope", "fa-shield-alt", "fa-comment", "fa-book", "fa-bell"].map((ic) => (
          <i key={ic} className={`fa ${ic} text-base cursor-pointer hover:text-white`} />
        ))}
      </div>
    </nav>
  );
}

/* ══════════════════════════════════════════════
   SIDEBAR
══════════════════════════════════════════════ */
export function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="bg-white border-r border-gray-200 min-h-full pb-5 w-[220px] flex-shrink-0">
      {/* Profile card */}
      <div className="flex gap-3 p-4 border-b border-gray-200">
        <div className="flex-shrink-0">
          <div className="w-[58px] h-[58px] border-[3px] border-[#C8102E] rounded-full flex items-center justify-center bg-white">
            <span className="text-[32px] font-black text-[#C8102E] italic font-serif leading-none">C</span>
          </div>
        </div>
        <div className="flex flex-col gap-0.5">
          <p className="text-[13px] font-semibold">Keshav Sharma</p>
          <p className="text-[12px] text-gray-500">UCID: M18070859</p>
          <p className="text-[12px] text-gray-500">Sex: <em>Not Specified</em></p>
          <a href="#" className="text-[#C8102E] text-[12px] mt-1 hover:underline">More Details</a>
        </div>
      </div>

      {/* Side nav */}
      <nav className="flex flex-col mt-1.5">
        {SIDE_NAV.map(({ icon, label }) => {
          const isActive = activePage === label;
          return (
            <button
              key={label}
              onClick={() => onNavigate(label)}
              className={`flex items-center gap-3 px-3.5 py-2.5 text-[13.5px] border-l-[3px] transition-all text-left w-full bg-transparent cursor-pointer
                ${isActive
                  ? "border-l-[#C8102E] text-[#C8102E] font-semibold bg-[#fdf2f4]"
                  : "border-l-transparent text-gray-800 hover:bg-[#f9f0f2] hover:text-[#C8102E]"
                }`}
            >
              <i className={`fa ${icon} w-4 text-center text-sm flex-shrink-0 ${isActive ? "text-[#C8102E]" : "text-gray-500"}`} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

/* ══════════════════════════════════════════════
   PAGE SHELL  –  wraps every page with shared chrome
   Props:
     activePage  – string matching a SIDE_NAV label
     onNavigate  – (label) => void
     children    – the page-specific <main> content
══════════════════════════════════════════════ */
export default function PageShell({ activePage, onNavigate, children }) {
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setBannerVisible(false), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex flex-col font-sans">
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />
      <TopBar />
      <SuccessBanner visible={bannerVisible} onClose={() => setBannerVisible(false)} />
      <SecondaryNav activePage={activePage} onNavigate={onNavigate} />

      <div className="flex flex-1 items-start">
        <Sidebar activePage={activePage} onNavigate={onNavigate} />
        <main className="flex-1 p-4 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
