import { Bird, Clock3 } from "lucide-react";

import { VerbExplorer } from "@/components/VerbExplorer";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <span className="brand">
          <span className="brand-mark"><Bird size={19} aria-hidden="true" /></span>
          Sean's Deutsch Verbformen
        </span>
        <span className="edition-label">
          <Clock3 size={15} aria-hidden="true" /> Präsens
        </span>
      </header>
      <main>
        <VerbExplorer />
        <p className="data-credit">
          Expanded verb data from <a href="https://github.com/natema/wordhoard/releases/tag/v0.1.0">Wordhoard</a>{" "}
          (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>). CEFR levels are approximate.
        </p>
      </main>
    </>
  );
}
