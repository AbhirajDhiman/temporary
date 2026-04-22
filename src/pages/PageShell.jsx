import { useState, useEffect } from "react";

/* ══════════════════════════════════════════════
   SHARED CONSTANTS
══════════════════════════════════════════════ */
export const NAV_LINKS = ["Dashboard", "Bearcat Bio", "Tasks", "Grades"];

export const SIDE_NAV = [
  { icon: "fa-th-large",       label: "Dashboard" },
  { icon: "fa-id-card",        label: "Bearcat Bio" },
  { icon: "fa-dollar-sign",    label: "Finances" },
  { icon: "fa-book-open",      label: "Courses" },
  { icon: "fa-chart-bar",      label: "Grades" },
];

/* ══════════════════════════════════════════════
   TOP BAR
══════════════════════════════════════════════ */
export function TopBar() {
  return (
    <header className="sticky top-0 z-50 flex h-12 items-center justify-between bg-[#1a1a1a] px-3 text-white md:h-11 md:px-4">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="truncate text-[14px] font-semibold tracking-wide md:text-[15px]">Bearcat Portal</span>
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
      <span>You have successfully signed in to University of Cincinnati as Sakshar Pruthi.</span>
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
    <nav className="bg-[#C8102E] px-3 py-2 text-white md:h-[42px] md:px-4 md:py-0">
      <div className="flex items-center gap-3 md:h-[42px]">
      <span className="hidden whitespace-nowrap text-[13px] font-semibold md:block">Welcome Sakshar Pruthi!</span>
      <ul className="flex flex-1 gap-0.5 overflow-x-auto">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <button
              onClick={() => onNavigate(link)}
              className={`flex h-9 items-center whitespace-nowrap border-b-[3px] border-l-0 border-r-0 border-t-0 bg-transparent px-3 text-[12px] text-white transition-all cursor-pointer md:h-[42px] md:text-[13px]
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
      </div>
    </nav>
  );
}

/* ══════════════════════════════════════════════
   SIDEBAR
══════════════════════════════════════════════ */
export function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="hidden w-[220px] flex-shrink-0 min-h-full border-r border-gray-200 bg-white pb-5 md:block">
      {/* Profile card */}
      <div className="flex gap-3 p-4 border-b border-gray-200">
        <div className="flex-shrink-0">
          <div className="w-[58px] h-[58px] border-[3px] border-[#C8102E] rounded-full flex items-center justify-center bg-white">
            <span className="text-[32px] font-black text-[#C8102E] italic font-serif leading-none">C</span>
          </div>
        </div>
        <div className="flex flex-col gap-0.5">
          <p className="text-[13px] font-semibold">Sakshar Pruthi</p>
          <p className="text-[12px] text-gray-500">UCID: M18070814</p>
          <p className="text-[12px] text-gray-500">Sex: <em>Male</em></p>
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

      <div className="md:hidden border-b border-gray-200 bg-white px-2 py-2">
        <div className="flex gap-2 overflow-x-auto">
          {SIDE_NAV.map(({ label }) => {
            const isActive = activePage === label;
            return (
              <button
                key={label}
                onClick={() => onNavigate(label)}
                className={`rounded-full px-3 py-1.5 text-xs whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-[#C8102E] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-1 items-start">
        <Sidebar activePage={activePage} onNavigate={onNavigate} />
        <main className="min-w-0 flex-1 p-3 md:p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
