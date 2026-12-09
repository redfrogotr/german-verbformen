import data from "@/data/perfekt.json";
import { reflexivePronouns, type Verb } from "@/data/verbs";

const entries: Record<string, string> = data;
const auxiliaries = {
  haben: ["habe", "hast", "hat", "haben", "habt", "haben"],
  sein: ["bin", "bist", "ist", "sind", "seid", "sind"],
} as const;
export function getPerfekt(verb: Verb) {
  const lemma = verb.infinitive === "möchten" ? "wollen" : verb.infinitive;
  const entry = entries[lemma] ?? entries[lemma.replace(/^sich /, "")];
  if (!entry) throw new Error(`Missing Perfekt data for ${lemma}`);

  return entry.split(";").map((variant) => {
    const [auxiliary, participle] = variant.split(" ");
    if (auxiliary !== "haben" && auxiliary !== "sein") {
      throw new Error(`Invalid Perfekt auxiliary for ${lemma}`);
    }

    return {
      auxiliary,
      participle,
      forms: auxiliaries[auxiliary].map((form, index) =>
        verb.tags.includes("reflexive")
          ? `${form} ${reflexivePronouns[index]} ${participle}`
          : `${form} ${participle}`,
      ),
    };
  });
}
