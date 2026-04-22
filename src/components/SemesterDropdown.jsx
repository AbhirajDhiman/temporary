import { useEffect, useRef, useState } from "react";

export default function SemesterDropdown({ value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative w-full sm:w-auto">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full min-w-[230px] items-center justify-between rounded-md border border-[#C8102E] bg-white px-3 py-2 text-left text-[13px] text-gray-800 shadow-sm transition hover:border-[#9e0b23] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/25"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{value}</span>
        <i className={`fa fa-chevron-down text-[11px] text-gray-500 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <ul
          className="absolute left-0 top-[calc(100%+4px)] z-30 w-full overflow-hidden rounded-md border border-gray-300 bg-white shadow-lg"
          role="listbox"
          aria-activedescendant={value}
        >
          {options.map((option) => {
            const isActive = option === value;
            return (
              <li key={option} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={`block w-full px-3 py-2 text-left text-[13px] transition-colors ${
                    isActive
                      ? "bg-[#C8102E] text-white"
                      : "text-gray-800 hover:bg-gray-100"
                  }`}
                >
                  {option}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
