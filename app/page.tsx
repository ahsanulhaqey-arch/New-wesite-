// Page 1: Home
import Link from "next/link";
import SourceLine from "@/components/SourceLine";
import type { Reference } from "@/content/sources";

type Fact = {
  label: string;
  value: string;
  detail: string;
  references: Reference[];
};

const facts: Fact[] = [
  {
    label: "Issued",
    value: "9 April 2024",
    detail: "By the International Accounting Standards Board (IASB).",
    references: [{ source: "support" }],
  },
  {
    label: "Effective date",
    value: "1 January 2027",
    detail:
      "For annual reporting periods beginning on or after this date. Earlier application is permitted.",
    references: [{ source: "standard" }],
  },
  {
    label: "What it replaces",
    value: "IAS 1",
    detail:
      "Presentation of Financial Statements. Many IAS 1 requirements carry forward unchanged.",
    references: [{ source: "standard" }, { source: "news" }],
  },
  {
    label: "How it is applied",
    value: "Retrospectively",
    detail:
      "The prior year’s comparative information is restated. The new requirements also apply to interim statements in the first year.",
    references: [{ source: "summary", where: "page 15" }],
  },
];

export default function HomePage() {
  return (
    <>
      <h1>Prepare for the move from IAS 1 to IFRS 18</h1>
      <p className="intro">
        IFRS 18, Presentation and Disclosure in Financial Statements, sets the
        overall requirements for how financial statements are presented and what
        they disclose. Its main focus is the income statement. It does not change
        how a company measures its financial performance or its overall profit
        figure.
      </p>
      <SourceLine
        references={[
          { source: "standard" },
          { source: "summary", where: "page 4" },
        ]}
      />

      <h2>Four key facts</h2>
      <dl className="facts">
        {facts.map((fact) => (
          <div key={fact.label} className="fact">
            <dt>{fact.label}</dt>
            <dd>
              <p className="fact-value">{fact.value}</p>
              <p>{fact.detail}</p>
              <SourceLine references={fact.references} />
            </dd>
          </div>
        ))}
      </dl>

      <h2>Where to start</h2>
      <p>
        Read <Link href="/changes">what changes</Link>, find{" "}
        <Link href="/dates">your dates</Link>, then work through the{" "}
        <Link href="/checklist">checklist</Link>.
      </p>
    </>
  );
}
