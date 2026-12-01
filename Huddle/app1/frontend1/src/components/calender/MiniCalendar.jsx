import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const defaultHighlights = [
  { label: "Client Sync",     time: "14:00 - 15:30", color: "bg-[#162B66]" },
  { label: "Project Review",  time: "15:45 - 17:00", color: "bg-indigo-500" },
  { label: "Team Standup",    time: "09:00 - 09:15", color: "bg-sky-500" },
  { label: "Design Critique", time: "11:00 - 12:30", color: "bg-slate-400" },
];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

function getDayClasses(day, isToday, isSelected) {
  if (!day) return "invisible";

  const baseClasses =
    "h-8 w-8 mx-auto rounded-lg text-xs tabular-nums flex items-center justify-center transition-colors cursor-pointer";

  if (isToday) {
    return `${baseClasses} bg-[#162B66] text-white font-semibold`;
  }

  if (isSelected && !isToday) {
    return `${baseClasses} bg-indigo-50 text-[#162B66] font-semibold`;
  }

  return `${baseClasses} hover:bg-slate-100 text-slate-700`;
}

function TodayHighlights({ highlights }) {
  if (!highlights || highlights.length === 0) return null;

  return (
    <div className="mt-5 pt-4 border-t border-slate-100">
      <p className="text-xs font-medium text-slate-500 mb-3">
        Today&apos;s schedule
      </p>
      <div className="flex flex-col gap-2">
        {highlights.map((h) => (
          <div
            key={h.label}
            className="flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-[#F7F8FA] transition-colors cursor-pointer"
          >
            <div className={`w-1 rounded-full ${h.color} self-stretch min-h-[1.75rem]`} />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-800 truncate">{h.label}</p>
              <p className="text-[11px] text-slate-400 tabular-nums mt-0.5">{h.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MiniCalendar({ highlights = defaultHighlights }) {
  const today = new Date();
  const [current, setCurrent] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });
  const [selected, setSelected] = useState(today.getDate());

  const daysInMonth = getDaysInMonth(current.year, current.month);
  const firstDay = getFirstDayOfMonth(current.year, current.month);
  const monthName = new Date(current.year, current.month).toLocaleString("default", {
    month: "long",
  });

  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const prevMonth = () =>
    setCurrent((c) =>
      c.month === 0
        ? { year: c.year - 1, month: 11 }
        : { year: c.year, month: c.month - 1 }
    );

  const nextMonth = () =>
    setCurrent((c) =>
      c.month === 11
        ? { year: c.year + 1, month: 0 }
        : { year: c.year, month: c.month + 1 }
    );

  const checkIsToday = (day) =>
    day === today.getDate() &&
    current.month === today.getMonth() &&
    current.year === today.getFullYear();

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] border border-slate-200/80">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-900 tabular-nums">
          {monthName} {current.year}
        </h3>
        <div className="flex gap-1">
          <button
            onClick={prevMonth}
            aria-label="Previous month"
            className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 text-slate-500" />
          </button>
          <button
            onClick={nextMonth}
            aria-label="Next month"
            className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 mb-1.5">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-[11px] font-medium text-slate-400 py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, i) => (
          <button
            key={i}
            onClick={() => day && setSelected(day)}
            disabled={!day}
            className={getDayClasses(day, checkIsToday(day), day === selected)}
          >
            {day}
          </button>
        ))}
      </div>

      <TodayHighlights highlights={highlights} />
    </div>
  );
}
