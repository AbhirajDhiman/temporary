import { useState } from "react";
import PageShell from "./PageShell";

/* ══════════════════════════════════════════════
   DATA
══════════════════════════════════════════════ */
const TASKS = [
  { due: "Due 5/10/2026", name: "Register for Classes(Summer Semester 2026)" },
  { due: "Due 5/15/2026",  name: "Pay Your Due" },
  { due: "Due 8/1/2026", name: "International Student Health Insurance" },
  { due: "Due 5/2/2026", name: "Presentation: Marketing" },
  { due: "Due 8/1/2026",  name: "Review Your Bearcat Bio" },
];

const FINANCES = [
  { amount: "$17,055.00", label: "Estimated Semester Tuition and Fees" },
  { amount: "$500.00",    label: "Estimated Semester Program Fee" },
  { amount: "$6,500.00",  label: "Due" },
];

const NAV_LINKS = ["Dashboard", "Bearcat Bio", "Tasks", "Grades"];

const SIDE_NAV = [
  { icon: "fa-th-large",       label: "Dashboard" },
  { icon: "fa-id-card",        label: "Bearcat Bio" },
  { icon: "fa-dollar-sign",    label: "Finances" },
  { icon: "fa-book-open",      label: "Courses" },
  { icon: "fa-chart-bar",      label: "Grades" },
];

/* ══════════════════════════════════════════════
   SUB-COMPONENTS
══════════════════════════════════════════════ */

/* ── Top Bar ── */
function TopBar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-[#1a1a1a] text-white h-11 px-4">
      <div className="flex items-center gap-2.5">
        {/* UC logo box */}
        <div className="w-[30px] h-[30px] bg-[#C8102E] rounded flex items-center justify-center text-white text-sm font-bold">
          ✥
        </div>
        
        <span className="text-[15px] font-semibold tracking-wide">Bearcat Portal</span>
      </div>
    
    </header>
  );
}

/* ── Success Banner ── */
function SuccessBanner({ onClose, visible }) {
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

/* ── Secondary Nav ── */
function SecondaryNav({ activeNav, setActiveNav }) {
  return (
    <nav className="flex items-center bg-[#C8102E] text-white h-[42px] px-4 gap-8">
      <span className="text-[13px] font-semibold whitespace-nowrap">Welcome Sakshar Pruthi!</span>

      <ul className="flex flex-1 gap-0.5">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <button
              onClick={() => setActiveNav(link)}
              className={`text-white text-[13px] px-3 h-[42px] flex items-center border-b-[3px] transition-all cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0
                ${activeNav === link
                  ? "bg-black/15 border-b-white"
                  : "border-b-transparent hover:bg-black/15 hover:border-b-white"
                }`}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>


    </nav>
  );
}

/* ── Sidebar ── */
function Sidebar({ activeNav, setActiveNav }) {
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
          <p className="text-[13px] font-semibold">Sakshar Pruthi</p>
          <p className="text-[12px] text-gray-500">UCID: M18070814</p>
          <p className="text-[12px] text-gray-500">Sex: <em>Male</em></p>
        </div>
      </div>

      {/* Side nav */}
      <nav className="flex flex-col mt-1.5">
        {SIDE_NAV.map(({ icon, label }) => {
          const isActive = activeNav === label;
          return (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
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

/* ── My Tasks Card ── */
function TasksCard() {
  return (
    <section className="bg-white border border-gray-200 rounded p-5">
      <h2 className="text-[15px] font-semibold text-gray-900">My Tasks</h2>

      <div className="flex items-center justify-between mt-2.5 mb-3">
        <span className="text-[22px] font-bold text-gray-900">{TASKS.length} Open</span>
      </div>

      <ul className="flex flex-col">
        {TASKS.map((task, i) => (
          <li
            key={i}
            className="flex items-center justify-between border-t border-gray-100 py-2 cursor-pointer hover:bg-[#fdf6f7] rounded transition-colors"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-[11.5px] text-gray-500">{task.due}</span>
              <span className="text-[13px] text-[#C8102E] font-medium hover:underline">{task.name}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── My Finances Card ── */
function FinancesCard() {
  const [semester, setSemester] = useState("Fall Semester 2026");

  return (
    <section className="bg-white border border-gray-200 rounded p-5 relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[15px] font-semibold text-gray-900">My Finances</h2>
      </div>

      {/* Dollar icon */}

      {/* Finance items */}
      <div className="flex flex-col gap-2 mt-1">
        {FINANCES.map((f, i) => (
          <div key={i}>
            <p className="text-[20px] font-bold text-gray-900">{f.amount}</p>
            <p className="text-[12px] text-gray-500">{f.label}</p>
          </div>
        ))}
      </div>

      {/* Action buttons */}
    </section>
  );
}

/* ══════════════════════════════════════════════
   DASHBOARD PAGE
══════════════════════════════════════════════ */
export default function Dashboard({ activePage, onNavigate }) {
  return (
    <PageShell activePage={activePage} onNavigate={onNavigate}>
      <div className="flex flex-col gap-4">
        <TasksCard />
        <FinancesCard />
      </div>
    </PageShell>
  );
}