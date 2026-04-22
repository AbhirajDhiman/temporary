import { useState } from "react";
import PageShell from "./PageShell";

/* ══════════════════════════════════════════════
   COURSES PAGE
   - Shows "My Courses" card with semester selector
   - Empty state: "No Classes in Fall Semester 2026."
   - Right panel (Academic Records Resources /
     Enrollment Verification) excluded as marked
     with X in the design reference
══════════════════════════════════════════════ */

function CoursesCard() {
  const [semester, setSemester] = useState("Fall Semester 2026");

  return (
    <section className="bg-white border border-gray-200 rounded p-6 min-h-[180px]">
      {/* Header row */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[#C8102E] text-[22px] font-bold">My Courses</h2>

        {/* Semester dropdown */}
        <div className="relative">
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="appearance-none border border-gray-300 rounded px-3 py-1.5 pr-8 text-[13px] text-gray-700 bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#C8102E]"
          >
            <option>Fall Semester 2026</option>
            <option>Spring Semester 2026</option>
            <option>Summer Semester 2026</option>
          </select>
          <i className="fa fa-chevron-down absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 text-[11px] pointer-events-none" />
        </div>
      </div>

      {/* Empty state */}
      <p className="text-[14px] font-semibold text-gray-800">
        No Classes in {semester}.
      </p>
    </section>
  );
}

export default function Courses({ activePage, onNavigate }) {
  return (
    <PageShell activePage={activePage} onNavigate={onNavigate}>
      <CoursesCard />
    </PageShell>
  );
}
