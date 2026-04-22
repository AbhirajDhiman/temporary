import { useState } from "react";
import PageShell from "./PageShell";
import SemesterDropdown from "../components/SemesterDropdown";

const FINANCES = [
  { amount: "$15,055.00", label: "Estimated Semester Tuition and Fees" },
  { amount: "$500.00", label: "Estimated Semester Program Fee" },
  { amount: "$4,499.00", label: "Estimated Semester On Campus Housing" },
  { amount: "$2,760.00", label: "Estimated Semester On Campus Food" },
];

const SEMESTER_OPTIONS = [
  "Fall Semester 2026",
  "Spring Semester 2026",
  "Summer Semester 2026",
];

function FinancesCard() {
  const [semester, setSemester] = useState("Fall Semester 2026");

  return (
    <section className="bg-white border border-gray-200 rounded p-4 sm:p-6 min-h-[300px]">
      {/* Header row */}
      <div className="mb-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-[#C8102E] text-[22px] font-bold">My Finances</h2>

        {/* Semester dropdown */}
        <SemesterDropdown value={semester} onChange={setSemester} options={SEMESTER_OPTIONS} />
      </div>

      {/* Dollar icon */}
      <div className="mb-5">
        <div className="w-[42px] h-[42px] bg-[#e97b2b] rounded-full flex items-center justify-center text-white text-lg">
          <i className="fa fa-dollar-sign" />
        </div>
      </div>

      {/* Finance items */}
      <div className="grid gap-3">
        {FINANCES.map((item) => (
          <div key={item.label} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="mb-2 text-lg font-semibold text-gray-900">{item.amount}</p>
            <p className="text-sm text-gray-600">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {[ "View Itemized Bill", "View Financial Aid", "Scholarship Search" ].map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => alert(`Action: "${label}"`)}
            className="w-full sm:w-auto rounded-lg bg-[#C8102E] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#9e0b23]"
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Finances({ activePage, onNavigate }) {
  return (
    <PageShell activePage={activePage} onNavigate={onNavigate}>
      <FinancesCard />
    </PageShell>
  );
}
