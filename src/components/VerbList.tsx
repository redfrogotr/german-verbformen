import { useState } from "react";
import { CornerDownRight } from "lucide-react";

import type { Verb } from "@/data/verbs";

type VerbListProps = {
  results: Verb[];
  selected: string;
  onSelect: (verb: Verb) => void;
  hasLevels: boolean;
};

const pageSize = 40;

export function VerbList({ results, selected, onSelect, hasLevels }: VerbListProps) {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  if (!hasLevels) {
    return (
      <div className="empty-state" role="status">
        <strong>No level selected</strong>
        <p>Choose A1, A2, or B1 to browse verbs.</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="empty-state" role="status">
        <strong>No verb found</strong>
        <p>Try an infinitive like “machen” or a form like “fährst”.</p>
      </div>
    );
  }

  return (
    <div className="verb-list" aria-label="Matching verbs">
      <ul>
      {results.slice(0, visibleCount).map((verb) => (
        <li key={verb.infinitive}>
          <button
            type="button"
            className="verb-list-item"
            aria-current={selected === verb.infinitive ? "true" : undefined}
            onClick={() => onSelect(verb)}
          >
            <span className={`level-dot level-${verb.level.toLowerCase()}`}>{verb.level}</span>
            <span className="verb-list-copy">
              <strong>{verb.infinitive}</strong>
              {verb.meaning && <small>{verb.meaning}</small>}
            </span>
            <CornerDownRight size={18} aria-hidden="true" />
          </button>
        </li>
      ))}
      </ul>
      {visibleCount < results.length && (
        <button
          type="button"
          className="more-results"
          onClick={() => setVisibleCount((count) => count + pageSize)}
        >
          Show {Math.min(pageSize, results.length - visibleCount)} more verbs
        </button>
      )}
    </div>
  );
}
