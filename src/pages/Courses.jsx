import { useState } from "react";
import PageShell from "./PageShell";
import SemesterDropdown from "../components/SemesterDropdown";

const SEMESTER_OPTIONS = [
  "Fall Semester 2026",
  "Spring Semester 2026",
  "Summer Semester 2026",
];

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
    <section className="bg-white border border-gray-200 rounded p-4 sm:p-6 min-h-[180px]">
      {/* Header row */}
      <div className="mb-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-[#C8102E] text-[22px] font-bold">My Courses</h2>

        {/* Semester dropdown */}
        <SemesterDropdown value={semester} onChange={setSemester} options={SEMESTER_OPTIONS} />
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
