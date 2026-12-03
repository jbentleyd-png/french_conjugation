const pronouns = [
  "je",
  "tu",
  "il",
  "elle",
  "on",
  "nous",
  "vous",
  "ils",
  "elles",
];

const verbs = [
  (venir = {
    name: "venir",
    je: "viens",
    tu: "viens",
    thirdSingular: "vient",
    nous: "venons",
    vous: "venez",
    thirdPlural: "viennent",
  }),
  (aller = {
    name: "aller",
    je: "vais",
    tu: "vas",
    thirdSingular: "va",
    nous: "allons",
    vous: "allez",
    thirdPlural: "vont",
  }),
];

// Check Answers:

const thirds = ["il", "elle", "on", "ils", "elles"];

function checkInput(input, pronoun, verbText) {
  // check if pronoun is third person and convert accordingly
  if (thirds.includes(pronoun)) {
    pronoun =
      pronoun == "ils" || pronoun == "elles" ? "thirdPlural" : "thirdSingular";
  }

  let verb = verbs.find((v) => v.name === verbText);
  return verb[pronoun] === input; // use brackets to use a var value as a property
}

// randomize pronoun
const pronounElement = document.getElementById("pronoun");

function randPronoun(pronouns) {
  chosenPronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
  pronounElement.textContent = chosenPronoun;
}

// randomize verb
const verbElement = document.getElementById("verb");

function randVerb(verbs) {
  chosenVerb = verbs[Math.floor(Math.random() * verbs.length)];
  verbElement.textContent = chosenVerb.name;
}

// Display feedback:
const feedback = document.getElementById("feedback");

document.getElementById("quiz").addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page reload
  let input = document.getElementById("answer").value.trim().toLowerCase();
  // check
  // display feedback
  if (checkInput(input, pronounElement.textContent, verbElement.textContent)) {
    feedback.textContent = "Correct!";
    feedback.style.color = "green";
  } else {
    feedback.textContent = "Try again!";
    feedback.style.color = "red";
  }
  console.log("ended");
});

// shuffle buttons:
document.getElementById("shuffleVerb").addEventListener("click", (e) => {
  randVerb(verbs);
});
document.getElementById("shufflePronoun").addEventListener("click", (e) => {
  randPronoun(pronouns);
});

// ON LOAD:
randVerb(verbs);
randPronoun(pronouns);
