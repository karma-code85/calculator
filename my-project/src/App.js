import React, { useState } from "react";

function calculatAge(day, month, year) {
  const d = parseInt(day, 10);
  const m = parseInt(month, 10);
  const y = parseInt(year, 10);

  if (!d || !m || !y) return null;

  const birth = new Date(y, m - 1, d);
  const today = new Date();

  if (isNaN(birth.getTime()) || birth > today) return null;

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days };
}

export default function App() {
  const today = new Date();
  const [day, setDay] = useState(String(today.getDate()).padStart(2, '0'));
  const [month, setMonth] = useState(String(today.getMonth() + 1).padStart(2, '0'));
  const [yest, setYear] = useState(String(today.getFullYear()));
  const [result, setResult] = useState(() => calculatAge(day, month, yest));

  function onCalculate() {
    const r = calculatAge(day, month, yest);
    setResult(r);
  }

  function formatNumber(n) {
    return n == null || Number.isNaN(n) ? '--' : String(n);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="relative max-w-3xl w-full bg-white shadow-md p-8 rounded-2xl rounded-br-big">
        <div className="flex gap-6 items-end">
          {/* Day input */}
          <div>
            <label>Day</label>
            <input
              type="number"
              value={day}
              min="1"
              max="31"
              onChange={(e) => setDay(e.target.value.replace(/\D/g, ''))}
              className="w-28 h-14 px-4 rounded-md border border-gray-200 text-2xl font-bold focus:outline-none"
            />
          </div>

          {/* Month input */}
          <div>
            <label>Month</label>
            <input
              type="number"
              value={month}
              min="1"
              max="12"
              onChange={(e) => setMonth(e.target.value.replace(/\D/g, ''))}
              className="w-28 h-14 px-4 rounded-md border border-gray-200 text-2xl font-bold focus:outline-none"
            />
          </div>

          {/* Year input */}
          <div>
            <label>Year</label>
            <input
              type="number"
              min="1900"
              max={today.getFullYear()}
              value={yest}
              onChange={(e) => setYear(e.target.value.replace(/\D/g, ''))}
              className="w-36 h-14 px-4 rounded-md border border-gray-200 text-2xl font-bold focus:outline-none"
            />
          </div>

          {/* Calculate button */}
          <button
            onClick={onCalculate}
            aria-label="calculate"
            className="ml-auto -mt-2 bg-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
          >
            +
          </button>
        </div>

        <hr className="my-6 border-t border-gray-200" />

        <div className="mt-6 space-y-6">
          <div className="flex items-baseline gap-6">
            <span className="text-6xl md:text-8xl font-extrabold text-purple-600">{formatNumber(result?.years)}</span>
            <span className="text-4xl md:text-6xl font-extrabold italic">years</span>
          </div>
          <div className="flex items-baseline gap-6">
            <span className="text-6xl md:text-8xl font-extrabold text-purple-600">{formatNumber(result?.months)}</span>
            <span className="text-4xl md:text-6xl font-extrabold italic">months</span>
          </div>
          <div className="flex items-baseline gap-6">
            <span className="text-6xl md:text-8xl font-extrabold text-purple-600">{formatNumber(result?.days)}</span>
            <span className="text-4xl md:text-6xl font-extrabold italic">days</span>
          </div>
        </div>
      </div>
    </div>
  );
}
