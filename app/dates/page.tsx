// Page 3: Your dates. The month picker itself is in DatePicker.tsx.
import type { Metadata } from "next";
import SourceLine from "@/components/SourceLine";
import DatePicker from "./DatePicker";

export const metadata: Metadata = { title: "Your dates" };

export default function DatesPage() {
  return (
    <>
      <h1>Your dates</h1>
      <p className="intro">
        Choose the month your financial year ends to see your first IFRS 18 year
        and the comparative year to restate.
      </p>

      <DatePicker />

      <h2>How the dates are worked out</h2>
      <p>
        IFRS 18 applies to annual periods beginning on or after 1 January 2027,
        and the prior year is restated. The page assumes a 12-month year that
        ends on the last day of the month, and that you do not apply IFRS 18
        early.
      </p>
      <SourceLine
        references={[
          { source: "standard" },
          { source: "summary", where: "page 15" },
        ]}
      />

      <h2>Check the position in Pakistan</h2>
      <p>
        These are the IASB’s dates. Pakistan has deferred a standard before: it
        moved the effective date of IFRS 17 for insurance companies. The
        profile linked below was last updated on 11 July 2024 and does not
        mention IFRS 18, so confirm with your auditor or the regulator that the
        same date applies to you.
      </p>
      <p>
        The same profile says medium-sized companies in Pakistan use the IFRS
        for SMEs Accounting Standard, and small-sized companies use a separate
        local standard.
      </p>
      <SourceLine references={[{ source: "pakistan" }]} />
    </>
  );
}
