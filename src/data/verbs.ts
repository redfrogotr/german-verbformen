import importedMeanings from "./english-meanings.json";
import importedVerbs from "./wordhoard-present.json";

export const pronouns = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"] as const;

export type Level = "A1" | "A2" | "B1";
export type VerbTag = "regular" | "irregular" | "modal" | "separable" | "reflexive";

export type Verb = {
  infinitive: string;
  meaning: string;
  level: Level;
  auxiliary?: "haben" | "sein";
  tags: VerbTag[];
  forms: readonly [string, string, string, string, string, string];
  example?: { de: string; en: string };
};

const verb = (
  infinitive: string,
  meaning: string,
  level: Level,
  auxiliary: "haben" | "sein",
  tags: VerbTag[],
  forms: Verb["forms"],
  de: string,
  en: string,
): Verb => ({ infinitive, meaning, level, auxiliary, tags, forms, example: { de, en } });

const curatedVerbs: Verb[] = [
  verb("sein", "to be", "A1", "sein", ["irregular"], ["bin", "bist", "ist", "sind", "seid", "sind"], "Ich bin heute zu Hause.", "I am at home today."),
  verb("haben", "to have", "A1", "haben", ["irregular"], ["habe", "hast", "hat", "haben", "habt", "haben"], "Wir haben viel Zeit.", "We have plenty of time."),
  verb("werden", "to become", "A1", "sein", ["irregular"], ["werde", "wirst", "wird", "werden", "werdet", "werden"], "Es wird langsam dunkel.", "It is slowly getting dark."),
  verb("machen", "to do, to make", "A1", "haben", ["regular"], ["mache", "machst", "macht", "machen", "macht", "machen"], "Was machst du am Wochenende?", "What are you doing at the weekend?"),
  verb("gehen", "to go", "A1", "sein", ["irregular"], ["gehe", "gehst", "geht", "gehen", "geht", "gehen"], "Wir gehen zu Fuß zur Arbeit.", "We walk to work."),
  verb("kommen", "to come", "A1", "sein", ["irregular"], ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"], "Kommst du aus Berlin?", "Do you come from Berlin?"),
  verb("wohnen", "to live, to reside", "A1", "haben", ["regular"], ["wohne", "wohnst", "wohnt", "wohnen", "wohnt", "wohnen"], "Sie wohnt in Hamburg.", "She lives in Hamburg."),
  verb("lernen", "to learn", "A1", "haben", ["regular"], ["lerne", "lernst", "lernt", "lernen", "lernt", "lernen"], "Ich lerne jeden Abend Deutsch.", "I learn German every evening."),
  verb("arbeiten", "to work", "A1", "haben", ["regular"], ["arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitet", "arbeiten"], "Er arbeitet in einem Krankenhaus.", "He works in a hospital."),
  verb("spielen", "to play", "A1", "haben", ["regular"], ["spiele", "spielst", "spielt", "spielen", "spielt", "spielen"], "Die Kinder spielen im Garten.", "The children are playing in the garden."),
  verb("heißen", "to be called", "A1", "haben", ["irregular"], ["heiße", "heißt", "heißt", "heißen", "heißt", "heißen"], "Ich heiße Mara.", "My name is Mara."),
  verb("sprechen", "to speak", "A1", "haben", ["irregular"], ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"], "Sprichst du Englisch?", "Do you speak English?"),
  verb("fahren", "to drive, to travel", "A1", "sein", ["irregular"], ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"], "Wir fahren morgen nach Köln.", "We are travelling to Cologne tomorrow."),
  verb("essen", "to eat", "A1", "haben", ["irregular"], ["esse", "isst", "isst", "essen", "esst", "essen"], "Was esst ihr zum Frühstück?", "What do you eat for breakfast?"),
  verb("trinken", "to drink", "A1", "haben", ["irregular"], ["trinke", "trinkst", "trinkt", "trinken", "trinkt", "trinken"], "Ich trinke gern Tee.", "I like drinking tea."),
  verb("schlafen", "to sleep", "A1", "haben", ["irregular"], ["schlafe", "schläfst", "schläft", "schlafen", "schlaft", "schlafen"], "Das Baby schläft schon.", "The baby is already asleep."),
  verb("lesen", "to read", "A1", "haben", ["irregular"], ["lese", "liest", "liest", "lesen", "lest", "lesen"], "Sie liest jeden Morgen die Zeitung.", "She reads the newspaper every morning."),
  verb("sehen", "to see", "A1", "haben", ["irregular"], ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"], "Ich sehe den Zug schon.", "I can already see the train."),
  verb("kaufen", "to buy", "A1", "haben", ["regular"], ["kaufe", "kaufst", "kauft", "kaufen", "kauft", "kaufen"], "Wir kaufen frisches Brot.", "We are buying fresh bread."),
  verb("brauchen", "to need", "A1", "haben", ["regular"], ["brauche", "brauchst", "braucht", "brauchen", "braucht", "brauchen"], "Brauchst du Hilfe?", "Do you need help?"),
  verb("finden", "to find", "A1", "haben", ["irregular"], ["finde", "findest", "findet", "finden", "findet", "finden"], "Ich finde den Schlüssel nicht.", "I cannot find the key."),
  verb("geben", "to give", "A1", "haben", ["irregular"], ["gebe", "gibst", "gibt", "geben", "gebt", "geben"], "Er gibt mir seine Nummer.", "He gives me his number."),
  verb("nehmen", "to take", "A1", "haben", ["irregular"], ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"], "Ich nehme einen Kaffee.", "I'll have a coffee."),
  verb("helfen", "to help", "A1", "haben", ["irregular"], ["helfe", "hilfst", "hilft", "helfen", "helft", "helfen"], "Hilfst du mir kurz?", "Can you help me for a moment?"),
  verb("können", "can, to be able to", "A1", "haben", ["modal", "irregular"], ["kann", "kannst", "kann", "können", "könnt", "können"], "Ich kann heute länger bleiben.", "I can stay longer today."),
  verb("müssen", "must, to have to", "A1", "haben", ["modal", "irregular"], ["muss", "musst", "muss", "müssen", "müsst", "müssen"], "Wir müssen jetzt gehen.", "We have to go now."),
  verb("wollen", "to want", "A1", "haben", ["modal", "irregular"], ["will", "willst", "will", "wollen", "wollt", "wollen"], "Was willst du essen?", "What do you want to eat?"),
  verb("sollen", "should, to be supposed to", "A1", "haben", ["modal", "irregular"], ["soll", "sollst", "soll", "sollen", "sollt", "sollen"], "Ich soll dich anrufen.", "I am supposed to call you."),
  verb("dürfen", "may, to be allowed to", "A1", "haben", ["modal", "irregular"], ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"], "Darf ich hier sitzen?", "May I sit here?"),
  verb("mögen", "to like", "A1", "haben", ["modal", "irregular"], ["mag", "magst", "mag", "mögen", "mögt", "mögen"], "Sie mag klassische Musik.", "She likes classical music."),
  verb("möchten", "would like", "A1", "haben", ["modal", "irregular"], ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"], "Ich möchte bitte bezahlen.", "I would like to pay, please."),
  verb("bleiben", "to stay", "A2", "sein", ["irregular"], ["bleibe", "bleibst", "bleibt", "bleiben", "bleibt", "bleiben"], "Bleibt ihr noch ein bisschen?", "Are you staying a little longer?"),
  verb("bringen", "to bring", "A2", "haben", ["irregular"], ["bringe", "bringst", "bringt", "bringen", "bringt", "bringen"], "Ich bringe einen Salat mit.", "I am bringing a salad."),
  verb("denken", "to think", "A2", "haben", ["irregular"], ["denke", "denkst", "denkt", "denken", "denkt", "denken"], "Denkst du oft an deine Reise?", "Do you often think about your trip?"),
  verb("wissen", "to know (a fact)", "A2", "haben", ["irregular"], ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"], "Weißt du die Antwort?", "Do you know the answer?"),
  verb("kennen", "to know, to be familiar with", "A2", "haben", ["irregular"], ["kenne", "kennst", "kennt", "kennen", "kennt", "kennen"], "Kennst du diese Stadt?", "Do you know this city?"),
  verb("treffen", "to meet", "A2", "haben", ["irregular"], ["treffe", "triffst", "trifft", "treffen", "trefft", "treffen"], "Wir treffen uns vor dem Kino.", "We are meeting in front of the cinema."),
  verb("laufen", "to run, to walk", "A2", "sein", ["irregular"], ["laufe", "läufst", "läuft", "laufen", "lauft", "laufen"], "Er läuft jeden Morgen im Park.", "He runs in the park every morning."),
  verb("tragen", "to carry, to wear", "A2", "haben", ["irregular"], ["trage", "trägst", "trägt", "tragen", "tragt", "tragen"], "Sie trägt heute einen Mantel.", "She is wearing a coat today."),
  verb("waschen", "to wash", "A2", "haben", ["irregular"], ["wasche", "wäschst", "wäscht", "waschen", "wascht", "waschen"], "Ich wasche mir die Hände.", "I wash my hands."),
  verb("anfangen", "to begin, to start", "A2", "haben", ["separable", "irregular"], ["fange an", "fängst an", "fängt an", "fangen an", "fangt an", "fangen an"], "Der Kurs fängt um neun Uhr an.", "The course starts at nine."),
  verb("aufstehen", "to get up", "A2", "sein", ["separable", "irregular"], ["stehe auf", "stehst auf", "steht auf", "stehen auf", "steht auf", "stehen auf"], "Ich stehe werktags früh auf.", "I get up early on weekdays."),
  verb("anrufen", "to call by phone", "A2", "haben", ["separable", "irregular"], ["rufe an", "rufst an", "ruft an", "rufen an", "ruft an", "rufen an"], "Rufst du deine Mutter an?", "Are you calling your mother?"),
  verb("einkaufen", "to shop", "A2", "haben", ["separable", "regular"], ["kaufe ein", "kaufst ein", "kauft ein", "kaufen ein", "kauft ein", "kaufen ein"], "Wir kaufen auf dem Markt ein.", "We shop at the market."),
  verb("verstehen", "to understand", "A2", "haben", ["irregular"], ["verstehe", "verstehst", "versteht", "verstehen", "versteht", "verstehen"], "Ich verstehe die Frage nicht.", "I do not understand the question."),
  verb("vergessen", "to forget", "A2", "haben", ["irregular"], ["vergesse", "vergisst", "vergisst", "vergessen", "vergesst", "vergessen"], "Er vergisst oft seinen Regenschirm.", "He often forgets his umbrella."),
  verb("erzählen", "to tell, to narrate", "A2", "haben", ["regular"], ["erzähle", "erzählst", "erzählt", "erzählen", "erzählt", "erzählen"], "Sie erzählt eine lustige Geschichte.", "She tells a funny story."),
  verb("erklären", "to explain", "A2", "haben", ["regular"], ["erkläre", "erklärst", "erklärt", "erklären", "erklärt", "erklären"], "Der Lehrer erklärt die Regel.", "The teacher explains the rule."),
  verb("besuchen", "to visit", "A2", "haben", ["regular"], ["besuche", "besuchst", "besucht", "besuchen", "besucht", "besuchen"], "Wir besuchen am Sonntag Freunde.", "We are visiting friends on Sunday."),
  verb("reisen", "to travel", "A2", "sein", ["regular"], ["reise", "reist", "reist", "reisen", "reist", "reisen"], "Sie reist gern mit dem Zug.", "She likes travelling by train."),
  verb("kochen", "to cook", "A2", "haben", ["regular"], ["koche", "kochst", "kocht", "kochen", "kocht", "kochen"], "Heute kocht mein Bruder.", "My brother is cooking today."),
  verb("bezahlen", "to pay", "A2", "haben", ["regular"], ["bezahle", "bezahlst", "bezahlt", "bezahlen", "bezahlt", "bezahlen"], "Bezahlen Sie bar oder mit Karte?", "Are you paying cash or by card?"),
  verb("bestellen", "to order", "A2", "haben", ["regular"], ["bestelle", "bestellst", "bestellt", "bestellen", "bestellt", "bestellen"], "Wir bestellen zwei Suppen.", "We are ordering two soups."),
  verb("öffnen", "to open", "A2", "haben", ["regular"], ["öffne", "öffnest", "öffnet", "öffnen", "öffnet", "öffnen"], "Das Museum öffnet um zehn.", "The museum opens at ten."),
  verb("schließen", "to close", "A2", "haben", ["irregular"], ["schließe", "schließt", "schließt", "schließen", "schließt", "schließen"], "Die Bibliothek schließt um acht.", "The library closes at eight."),
  verb("entscheiden", "to decide", "B1", "haben", ["irregular"], ["entscheide", "entscheidest", "entscheidet", "entscheiden", "entscheidet", "entscheiden"], "Wir entscheiden das gemeinsam.", "We will decide that together."),
  verb("empfehlen", "to recommend", "B1", "haben", ["irregular"], ["empfehle", "empfiehlst", "empfiehlt", "empfehlen", "empfehlt", "empfehlen"], "Welches Buch empfiehlst du?", "Which book do you recommend?"),
  verb("beginnen", "to begin", "B1", "haben", ["irregular"], ["beginne", "beginnst", "beginnt", "beginnen", "beginnt", "beginnen"], "Die Sitzung beginnt pünktlich.", "The meeting begins on time."),
  verb("gewinnen", "to win", "B1", "haben", ["irregular"], ["gewinne", "gewinnst", "gewinnt", "gewinnen", "gewinnt", "gewinnen"], "Unsere Mannschaft gewinnt das Spiel.", "Our team wins the match."),
  verb("verlieren", "to lose", "B1", "haben", ["irregular"], ["verliere", "verlierst", "verliert", "verlieren", "verliert", "verlieren"], "Ich verliere nie die Hoffnung.", "I never lose hope."),
  verb("anbieten", "to offer", "B1", "haben", ["separable", "irregular"], ["biete an", "bietest an", "bietet an", "bieten an", "bietet an", "bieten an"], "Das Hotel bietet Frühstück an.", "The hotel offers breakfast."),
  verb("teilnehmen", "to participate", "B1", "haben", ["separable", "irregular"], ["nehme teil", "nimmst teil", "nimmt teil", "nehmen teil", "nehmt teil", "nehmen teil"], "Sie nimmt an einem Workshop teil.", "She is taking part in a workshop."),
  verb("gefallen", "to please, to appeal to", "B1", "haben", ["irregular"], ["gefalle", "gefällst", "gefällt", "gefallen", "gefallt", "gefallen"], "Das neue Büro gefällt mir.", "I like the new office."),
  verb("gehören", "to belong", "B1", "haben", ["regular"], ["gehöre", "gehörst", "gehört", "gehören", "gehört", "gehören"], "Wem gehört dieses Fahrrad?", "Who does this bicycle belong to?"),
  verb("passieren", "to happen", "B1", "sein", ["regular"], ["passiere", "passierst", "passiert", "passieren", "passiert", "passieren"], "So etwas passiert manchmal.", "Something like that happens sometimes."),
  verb("versuchen", "to try", "B1", "haben", ["regular"], ["versuche", "versuchst", "versucht", "versuchen", "versucht", "versuchen"], "Ich versuche, früher zu kommen.", "I am trying to come earlier."),
  verb("verbessern", "to improve", "B1", "haben", ["regular"], ["verbessere", "verbesserst", "verbessert", "verbessern", "verbessert", "verbessern"], "Du verbesserst dein Deutsch schnell.", "You are improving your German quickly."),
  verb("vergleichen", "to compare", "B1", "haben", ["irregular"], ["vergleiche", "vergleichst", "vergleicht", "vergleichen", "vergleicht", "vergleichen"], "Wir vergleichen die beiden Angebote.", "We compare the two offers."),
  verb("beschreiben", "to describe", "B1", "haben", ["irregular"], ["beschreibe", "beschreibst", "beschreibt", "beschreiben", "beschreibt", "beschreiben"], "Kannst du den Weg beschreiben?", "Can you describe the way?"),
  verb("vorbereiten", "to prepare", "B1", "haben", ["separable", "regular"], ["bereite vor", "bereitest vor", "bereitet vor", "bereiten vor", "bereitet vor", "bereiten vor"], "Wir bereiten das Treffen vor.", "We are preparing the meeting."),
  verb("sich interessieren", "to be interested", "B1", "haben", ["reflexive", "regular"], ["interessiere mich", "interessierst dich", "interessiert sich", "interessieren uns", "interessiert euch", "interessieren sich"], "Ich interessiere mich für Geschichte.", "I am interested in history."),
  verb("sich erinnern", "to remember", "B1", "haben", ["reflexive", "regular"], ["erinnere mich", "erinnerst dich", "erinnert sich", "erinnern uns", "erinnert euch", "erinnern sich"], "Erinnerst du dich an den Ort?", "Do you remember the place?"),
  verb("sich fühlen", "to feel", "B1", "haben", ["reflexive", "regular"], ["fühle mich", "fühlst dich", "fühlt sich", "fühlen uns", "fühlt euch", "fühlen sich"], "Ich fühle mich heute besser.", "I feel better today."),
  verb("lassen", "to let, to leave", "B1", "haben", ["irregular"], ["lasse", "lässt", "lässt", "lassen", "lasst", "lassen"], "Lass das Fenster bitte offen.", "Please leave the window open."),
  verb("halten", "to hold, to stop", "B1", "haben", ["irregular"], ["halte", "hältst", "hält", "halten", "haltet", "halten"], "Der Bus hält am Rathaus.", "The bus stops at the town hall."),
  verb("ziehen", "to pull, to move", "B1", "sein", ["irregular"], ["ziehe", "ziehst", "zieht", "ziehen", "zieht", "ziehen"], "Wir ziehen im Mai nach Bonn.", "We are moving to Bonn in May."),
  verb("schreiben", "to write", "B1", "haben", ["irregular"], ["schreibe", "schreibst", "schreibt", "schreiben", "schreibt", "schreiben"], "Sie schreibt eine E-Mail.", "She is writing an email."),
  verb("antworten", "to answer", "B1", "haben", ["regular"], ["antworte", "antwortest", "antwortet", "antworten", "antwortet", "antworten"], "Warum antwortest du nicht?", "Why are you not answering?"),
  verb("sich anmelden", "to register, to sign up", "A2", "haben", ["separable", "reflexive", "regular"], ["melde mich an", "meldest dich an", "meldet sich an", "melden uns an", "meldet euch an", "melden sich an"], "Ich melde mich für den Kurs an.", "I am signing up for the course."),
  verb("sich vorstellen", "to introduce oneself", "A1", "haben", ["separable", "reflexive", "regular"], ["stelle mich vor", "stellst dich vor", "stellt sich vor", "stellen uns vor", "stellt euch vor", "stellen sich vor"], "Ich stelle mich kurz vor.", "I'll briefly introduce myself."),
  verb("sich bewerben", "to apply for a job or position", "B1", "haben", ["reflexive", "irregular"], ["bewerbe mich", "bewirbst dich", "bewirbt sich", "bewerben uns", "bewerbt euch", "bewerben sich"], "Sie bewirbt sich um eine Stelle.", "She is applying for a job."),
  verb("sich beschweren", "to complain", "B1", "haben", ["reflexive", "regular"], ["beschwere mich", "beschwerst dich", "beschwert sich", "beschweren uns", "beschwert euch", "beschweren sich"], "Er beschwert sich über den Lärm.", "He is complaining about the noise."),
  verb("sich erkundigen", "to inquire, to ask for information", "B1", "haben", ["reflexive", "regular"], ["erkundige mich", "erkundigst dich", "erkundigt sich", "erkundigen uns", "erkundigt euch", "erkundigen sich"], "Ich erkundige mich nach den Öffnungszeiten.", "I'll ask about the opening hours."),
  verb("sich verlaufen", "to get lost on foot", "B1", "haben", ["reflexive", "irregular"], ["verlaufe mich", "verläufst dich", "verläuft sich", "verlaufen uns", "verlauft euch", "verlaufen sich"], "Verläufst du dich hier oft?", "Do you often get lost here?"),
];

const curatedInfinitives = new Set(curatedVerbs.map((entry) => entry.infinitive));
const englishMeanings: Record<string, string> = importedMeanings;
const reflexiveInfinitives = new Set([
  "ausruhen", "bedanken", "beeilen", "benehmen", "erholen", "schämen", "verlieben", "weigern",
]);
export const reflexivePronouns = ["mich", "dich", "sich", "uns", "euch", "sich"] as const;

const additionalVerbs = importedVerbs.flatMap<Verb>((row) => {
  const [infinitive, level, ich, du, er, wir, ihr, sie] = row;
  if (curatedInfinitives.has(infinitive) || (level !== "A1" && level !== "A2" && level !== "B1")) {
    return [];
  }

  const isReflexive = reflexiveInfinitives.has(infinitive);
  const tags: VerbTag[] = wir.includes(" ") ? ["separable"] : [];
  if (isReflexive) tags.push("reflexive");

  function withReflexive(form: string, index: number) {
    if (!isReflexive) return form;
    const [main, prefix] = form.split(" ");
    return prefix ? `${main} ${reflexivePronouns[index]} ${prefix}` : `${main} ${reflexivePronouns[index]}`;
  }

  return [{
    infinitive: isReflexive ? `sich ${infinitive}` : infinitive,
    meaning: englishMeanings[infinitive],
    level,
    forms: [
      withReflexive(ich, 0), withReflexive(du, 1), withReflexive(er, 2),
      withReflexive(wir, 3), withReflexive(ihr, 4), withReflexive(sie, 5),
    ],
    tags,
  }];
});

export const verbs = [...curatedVerbs, ...additionalVerbs];
