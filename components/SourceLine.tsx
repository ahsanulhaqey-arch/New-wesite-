// The small "Source: ..." line shown under each fact.
import { sources, type Reference } from "@/content/sources";

export default function SourceLine({ references }: { references: Reference[] }) {
  return (
    <p className="source">
      {references.length > 1 ? "Sources: " : "Source: "}
      {references.map((reference, index) => (
        <span key={reference.source}>
          {index > 0 && "; "}
          <a href={sources[reference.source].url}>
            {sources[reference.source].title}
          </a>
          {reference.where && `, ${reference.where}`}
        </span>
      ))}
    </p>
  );
}
