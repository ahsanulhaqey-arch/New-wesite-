// Page 2: What changes. The words are in content/changes.ts.
import type { Metadata } from "next";
import SourceLine from "@/components/SourceLine";
import { changes } from "@/content/changes";

export const metadata: Metadata = { title: "What changes" };

export default function ChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p className="intro">
        The five main changes for a finance team moving from IAS 1 to IFRS 18.
      </p>

      <ol className="changes">
        {changes.map((change) => (
          <li key={change.title}>
            <h2>{change.title}</h2>
            <p>{change.text}</p>
            <SourceLine references={change.references} />
          </li>
        ))}
      </ol>
    </>
  );
}
