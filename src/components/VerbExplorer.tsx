"use client";

import { useMemo, useRef, useState } from "react";
import { List, Search, SlidersHorizontal, X } from "lucide-react";

import { VerbDetail } from "@/components/VerbDetail";
import { VerbList } from "@/components/VerbList";
import { verbs, type Level, type Verb } from "@/data/verbs";
import { filterVerbs } from "@/lib/search";

const levels: Level[] = ["A1", "A2", "B1"];
const suggestions = ["machen", "fährst", "to know", "möchtest"];

export function VerbExplorer() {
  const [query, setQuery] = useState("");
  const [activeLevels, setActiveLevels] = useState<Level[]>(levels);
  const [selectedInfinitive, setSelectedInfinitive] = useState("machen");
  const detailRef = useRef<HTMLDivElement>(null);

  const results = useMemo(
    () => filterVerbs(verbs, query, activeLevels),
    [query, activeLevels],
  );
  const selectedVerb =
    results.find((verb) => verb.infinitive === selectedInfinitive) ?? results[0] ?? verbs[0];

  function toggleLevel(level: Level) {
    setActiveLevels((current) =>
      current.includes(level) ? current.filter((item) => item !== level) : [...current, level],
    );
  }

  function selectVerb(verb: Verb) {
    setSelectedInfinitive(verb.infinitive);
    if (window.matchMedia("(max-width: 760px)").matches) {
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }

  function applySuggestion(value: string) {
    setQuery(value);
    const firstMatch = filterVerbs(verbs, value, activeLevels)[0];
    if (firstMatch) setSelectedInfinitive(firstMatch.infinitive);
  }

  return (
    <section className="explorer" id="verbs" aria-labelledby="explorer-title">
      <div className="search-heading">
        <h1 id="explorer-title">Verb search</h1>
        <p>Search {verbs.length.toLocaleString("en")} German verbs by infinitive or present-tense form. English meanings are available for selected verbs.</p>
      </div>

      <div className="search-shell">
        <Search size={24} aria-hidden="true" />
        <label className="sr-only" htmlFor="verb-search">Search German verbs</label>
        <input
          id="verb-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try machen, machst, or ‘to make’"
          autoComplete="off"
        />
        {query && (
          <button type="button" className="clear-button" onClick={() => setQuery("")} aria-label="Clear search">
            <X size={20} aria-hidden="true" />
          </button>
        )}
        <span className="search-count" aria-live="polite">{results.length} found</span>
      </div>

      <div className="search-tools">
        <div className="level-filters" role="group" aria-label="Filter by CEFR level">
          <span className="icon-label"><SlidersHorizontal size={16} aria-hidden="true" /> Level</span>
          {levels.map((level) => (
            <button
              type="button"
              key={level}
              aria-pressed={activeLevels.includes(level)}
              onClick={() => toggleLevel(level)}
            >
              {level}
            </button>
          ))}
        </div>
        <div className="suggestions" aria-label="Example searches">
          <span>Try</span>
          {suggestions.map((suggestion) => (
            <button type="button" key={suggestion} onClick={() => applySuggestion(suggestion)}>
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <div className="explorer-grid">
        <aside className="results-panel" aria-labelledby="results-title">
          <header>
            <h2 className="icon-label" id="results-title"><List size={18} aria-hidden="true" /> Results</h2>
            <span>{results.length}</span>
          </header>
          <VerbList
            key={JSON.stringify([query, activeLevels])}
            results={results}
            selected={selectedVerb.infinitive}
            onSelect={selectVerb}
            hasLevels={activeLevels.length > 0}
          />
        </aside>
        <div className="detail-panel" ref={detailRef}>
          <VerbDetail verb={selectedVerb} />
        </div>
      </div>
    </section>
  );
}
