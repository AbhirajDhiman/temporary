import { useState } from "react";
import PageShell from "./PageShell";

/* ══════════════════════════════════════════════
   DATA
══════════════════════════════════════════════ */
const TASKS = [
  { due: "Due 8/17/2026", name: "Review Your Housing Information" },
  { due: "Due 5/1/2026",  name: "Request a Housing Exemption" },
  { due: "Due 5/15/2026", name: "Math Placement" },
  { due: "Due 5/15/2026", name: "Placement Self-Assessment" },
  { due: "Due 5/15/2026", name: "Pre-enrollment Questionnaire" },
  { due: "Due 5/4/2026",  name: "International Pre-Orientation" },
  { due: "Due 7/13/2026", name: "In Person Bearcats Bound Orientation" },
  { due: "Due 7/1/2026",  name: "Submit Picture for Student ID" },
  { due: "Due 8/1/2026",  name: "Review Your Bearcat Bio" },
  { due: "Due 5/15/2026", name: "Your UC Mindset" },
];

const FINANCES = [
  { amount: "$15,055.00", label: "Estimated Semester Tuition and Fees" },
  { amount: "$500.00",    label: "Estimated Semester Program Fee" },
  { amount: "$4,499.00",  label: "Estimated Semester On Campus Housing" },
  { amount: "$2,760.00",  label: "Estimated Semester On Campus Food" },
];

const NAV_LINKS = ["Dashboard", "Bearcat Bio", "Tasks", "Grades", "Program Resources"];

const SIDE_NAV = [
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

/* ── Success Banner ── */
function SuccessBanner({ onClose, visible }) {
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

/* ── Secondary Nav ── */
function SecondaryNav({ activeNav, setActiveNav }) {
  return (
    <nav className="flex items-center bg-[#C8102E] text-white h-[42px] px-4 gap-8">
      <span className="text-[13px] font-semibold whitespace-nowrap">Welcome Keshav Sharma!</span>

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

      <div className="flex items-center gap-3.5 text-white/85">
        {["fa-envelope", "fa-shield-alt", "fa-comment", "fa-book", "fa-bell"].map((ic) => (
          <i key={ic} className={`fa ${ic} text-base cursor-pointer hover:text-white`} />
        ))}
      </div>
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
          <p className="text-[13px] font-semibold">Keshav Sharma</p>
          <p className="text-[12px] text-gray-500">UCID: M18070859</p>
          <p className="text-[12px] text-gray-500">Sex: <em>Not Specified</em></p>
          <a href="#" className="text-[#C8102E] text-[12px] mt-1 hover:underline">More Details</a>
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
        <div className="w-[42px] h-[42px] bg-[#2ecc71] rounded-full flex items-center justify-center text-white text-lg">
          <i className="fa fa-list-check" />
        </div>
      </div>

      <ul className="flex flex-col">
        {TASKS.map((task, i) => (
          <li
            key={i}
            onClick={() => alert(`Opening task: "${task.name}"`)}
            className="flex items-center justify-between border-t border-gray-100 py-2 cursor-pointer hover:bg-[#fdf6f7] rounded transition-colors"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-[11.5px] text-gray-500">{task.due}</span>
              <span className="text-[13px] text-[#C8102E] font-medium hover:underline">{task.name}</span>
            </div>
            <i className="fa fa-chevron-right text-gray-400 text-[13px] flex-shrink-0" />
          </li>
        ))}
      </ul>

      <button
        onClick={() => alert("Viewing all tasks…")}
        className="mt-3.5 px-4 py-1.5 border border-gray-300 rounded text-[13px] text-gray-800 bg-white hover:bg-gray-100 transition-colors cursor-pointer"
      >
        View All Tasks
      </button>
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
        <select
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1 text-[12px] text-gray-500 bg-white cursor-pointer"
        >
          <option>Fall Semester 2026</option>
          <option>Spring Semester 2026</option>
        </select>
      </div>

      {/* Dollar icon */}
      <div className="absolute top-[18px] right-5 w-[42px] h-[42px] bg-[#e97b2b] rounded-full flex items-center justify-center text-white text-lg">
        <i className="fa fa-dollar-sign" />
      </div>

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
      <div className="flex flex-wrap gap-2.5 mt-4">
        {["View Itemized Bill", "View Financial Aid", "Scholarship Search"].map((label) => (
          <button
            key={label}
            onClick={() => alert(`Action: "${label}"`)}
            className="bg-[#C8102E] hover:bg-[#9e0b23] text-white border-none rounded px-3.5 py-1.5 text-[13px] transition-colors cursor-pointer"
          >
            {label}
          </button>
        ))}
      </div>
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