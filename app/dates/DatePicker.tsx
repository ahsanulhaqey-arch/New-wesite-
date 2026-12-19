"use client"; // Runs in the browser, because it reacts to the month chosen.

import { useState } from "react";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// The first and last day of a 12-month financial year, as text.
// "month" is 1 for January up to 12 for December.
function financialYear(month: number, endYear: number) {
  const name = months[month - 1];
  // Day 0 of the next month is the last day of this one, so leap years work.
  const lastDay = new Date(endYear, month, 0).getDate();

  // A December year-end starts in January of the same year.
  // Any other year-end starts the previous year, in the following month.
  const start =
    month === 12
      ? `1 January ${endYear}`
      : `1 ${months[month]} ${endYear - 1}`;

  return { start, end: `${lastDay} ${name} ${endYear}` };
}

export default function DatePicker() {
  // The chosen month number, or 0 when nothing is chosen yet.
  const [month, setMonth] = useState(0);

  // IFRS 18 applies to years beginning on or after 1 January 2027.
  // A December year-end meets that in the year ending 2027; others in 2028.
  const firstEndYear = month === 12 ? 2027 : 2028;

  const firstYear = month > 0 && financialYear(month, firstEndYear);
  const comparativeYear = month > 0 && financialYear(month, firstEndYear - 1);

  return (
    <div className="date-picker">
      <label htmlFor="year-end">Financial year-end month</label>
      <select
        id="year-end"
        value={month}
        onChange={(event) => setMonth(Number(event.target.value))}
      >
        <option value={0}>Choose a month</option>
        {months.map((name, index) => (
          <option key={name} value={index + 1}>
            {name}
          </option>
        ))}
      </select>

      {/* aria-live tells screen readers to read out the new dates */}
      <div aria-live="polite">
        {firstYear && comparativeYear && (
          <dl className="years">
            <div className="year">
              <dt>Comparative year to restate</dt>
              <dd>
                <strong>Year ending {comparativeYear.end}</strong>
                Starts {comparativeYear.start}
              </dd>
            </div>
            <div className="year year-first">
              <dt>First IFRS 18 year</dt>
              <dd>
                <strong>Year ending {firstYear.end}</strong>
                Starts {firstYear.start}
              </dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}
