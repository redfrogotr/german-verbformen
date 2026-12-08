import { CircleHelp, Clock3, Quote, Table2, Users } from "lucide-react";

import { pronouns, type Verb, type VerbTag } from "@/data/verbs";

const tagLabels: Record<VerbTag, string> = {
  regular: "regular",
  irregular: "irregular",
  modal: "modal verb",
  separable: "separable",
  reflexive: "reflexive",
};

export function VerbDetail({ verb }: { verb: Verb }) {
  return (
    <article className="verb-detail" aria-labelledby="verb-title">
      <header className="detail-header">
        <div>
          <p className="detail-kicker icon-label"><Clock3 size={15} aria-hidden="true" /> Present tense</p>
          <h2 id="verb-title">{verb.infinitive}</h2>
          {verb.meaning && <p className="meaning">{verb.meaning}</p>}
        </div>
        <span className={`level-badge level-${verb.level.toLowerCase()}`}>{verb.level}</span>
      </header>

      {(verb.tags.length > 0 || verb.auxiliary) && (
        <div className="grammar-line">
          {verb.tags.map((tag) => <span key={tag}>{tagLabels[tag]}</span>)}
          {verb.auxiliary && <span>perfect auxiliary: <strong>{verb.auxiliary}</strong></span>}
        </div>
      )}

      <div className="conjugation-wrap">
        <table>
          <caption className="sr-only">Present-tense conjugation of {verb.infinitive}</caption>
          <thead>
            <tr>
              <th scope="col"><span className="icon-label"><Users size={15} aria-hidden="true" /> Person</span></th>
              <th scope="col"><span className="icon-label"><Table2 size={15} aria-hidden="true" /> Verb form</span></th>
            </tr>
          </thead>
          <tbody>
            {pronouns.map((pronoun, index) => (
              <tr key={pronoun}>
                <th scope="row">{pronoun}</th>
                <td>{verb.forms[index]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {verb.example && (
        <blockquote className="example-block">
          <Quote size={22} aria-hidden="true" />
          <p lang="de">{verb.example.de}</p>
          <footer>{verb.example.en}</footer>
        </blockquote>
      )}

      {verb.tags.includes("irregular") && (
        <div className="learning-note">
          <CircleHelp size={20} aria-hidden="true" />
          <p><strong>Watch the stem.</strong> This verb changes in at least one present-tense form, so learn the form together with its pronoun.</p>
        </div>
      )}
    </article>
  );
}
