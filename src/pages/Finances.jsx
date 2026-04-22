import { useState } from "react";
import PageShell from "./PageShell";

const FINANCES = [
  { amount: "$15,055.00", label: "Estimated Semester Tuition and Fees" },
  { amount: "$500.00", label: "Estimated Semester Program Fee" },
  { amount: "$4,499.00", label: "Estimated Semester On Campus Housing" },
  { amount: "$2,760.00", label: "Estimated Semester On Campus Food" },
];

function FinancesCard() {
  const [semester, setSemester] = useState("Fall Semester 2026");

  return (
    <section className="bg-white border border-gray-200 rounded p-6 min-h-[300px]">
      {/* Header row */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[#C8102E] text-[22px] font-bold">My Finances</h2>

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
      <div className="mt-6 flex flex-wrap gap-3">
        {[ "View Itemized Bill", "View Financial Aid", "Scholarship Search" ].map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => alert(`Action: "${label}"`)}
            className="rounded-lg bg-[#C8102E] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#9e0b23]"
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
