const verbs = [
  {
    name: "venir",
    je: "viens",
    tu: "viens",
    il: "vient",
    elle: "vient",
    on: "vient",
    nous: "venons",
    vous: "venez",
    ils: "viennent",
    elles: "viennent",
  },
  {
    name: "aller",
    je: "vais",
    tu: "vas",
    il: "va",
    elle: "va",
    on: "va",
    nous: "allons",
    vous: "allez",
    ils: "vont",
    elles: "vont",
  },
];

const presentVerbs = [
  {
    name: "venir",
    je: "viens",
    tu: "viens",
    il: "vient",
    elle: "vient",
    nous: "venons",
    vous: "venez",
    ils: "viennent",
    elles: "viennent",
  },
  {
    name: "aller",
    je: "vais",
    tu: "vas",
    il: "va",
    elle: "va",
    nous: "allons",
    vous: "allez",
    ils: "vont",
    elles: "vont",
  },
];

const futurVerbs = [
  {
    name: "venir",
    je: "viendrai",
    tu: "viendras",
    thirdSingular: "viendra",
    nous: "viendrons",
    vous: "viendrez",
    ils: "viendront",
    elles: "viendront",
  },
  // this could be a could place to notice whether a verb will blend with 'je'
  {
    name: "aller",
    je: "irai",
    tu: "iras",
    thirdSingular: "ira",
    nous: "irons",
    vous: "irez",
    ils: "iront",
    elles: "iront",
  },
];

// ok this one will need to add:
// multiple correct versions for 'vous', 'je'
// il and elle work differently
// note that etre verbs agree with subject, avoir ones agree with a preceding direct object

/*
const PCVerbs = [
  {
    name: "venir",
    je: "suis venu",
    tu: "es venu",
    thirdSingular: "sont venus",
    nous: "sommes venus",
    vous: "venez",
    thirdPlural: "sont venus",
  },
  {
    name: "aller",
    je: "vais",
    tu: "vas",
    thirdSingular: "va",
    nous: "allons",
    vous: "allez",
    thirdPlural: "vont",
  },
];
*/

const tenseStrings = ["present", "futur"];

const tenses = {
  present: presentVerbs,
  futur: futurVerbs,
};

export { verbs, presentVerbs, futurVerbs, tenses, tenseStrings };
