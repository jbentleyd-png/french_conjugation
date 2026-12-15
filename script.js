import {
  verbs,
  presentVerbs,
  futurVerbs,
  tenses,
  tenseStrings,
} from "./verbs.js";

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

// RANDOMIZATION:
const pronounElement = document.getElementById("pronoun");
function randPronoun(pronouns) {
  let chosenPronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
  pronounElement.textContent = chosenPronoun;
}
// precedes verb due to data structure:
const tenseElement = document.getElementById("tense");
function randTense(tenses) {
  let chosenTense = tenses[Math.floor(Math.random() * tenses.length)];
  tenseElement.textContent = chosenTense;
}

const verbElement = document.getElementById("verb");
function randVerb(verbs) {
  let chosenVerb = verbs[Math.floor(Math.random() * verbs.length)];
  verbElement.textContent = chosenVerb.name;
}

// Shuffle on load:
randVerb(verbs);
randPronoun(pronouns);
randTense(tenseStrings);

// shuffle buttons:
document.getElementById("shuffleVerb").addEventListener("click", (e) => {
  randVerb(verbs);
});
document.getElementById("shufflePronoun").addEventListener("click", (e) => {
  randPronoun(pronouns);
});
document.getElementById("shuffleTense").addEventListener("click", (e) => {
  randTense(tenseStrings);
});

// INPUT/ OUTPUT:
// Check Answers:

function fetchAnswer(verb, pronoun, tense) {
  console.log(`pronoun is: ${pronoun}`);
  console.log("verb of the day is:");
  console.log(verb);
  let verbArr = tenses[tense];
  console.log("tense is:");
  console.log(verbArr);
  let answerVerb = verbArr.find((v) => v.name === verb);
  console.log(answerVerb[pronoun]);
  return answerVerb[pronoun]; // use brackets to use a var value as a property
}

function checkInput(input, pronoun, verb, tense) {
  return fetchAnswer(verb, pronoun, tense) === input;
}

// Display feedback:
const feedback = document.getElementById("feedback");

document.getElementById("quiz").addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page reload
  let input = document.getElementById("answer").value.trim().toLowerCase();
  // check
  // display feedback
  if (
    checkInput(
      input,
      pronounElement.textContent,
      verbElement.textContent,
      tenseElement.textContent,
    )
  ) {
    feedback.textContent = "Correct!";
    feedback.style.color = "green";
  } else {
    let correctAnswer = fetchAnswer(
      verbElement.textContent,
      pronounElement.textContent,
      tenseElement.textContent,
    ); // breaking
    feedback.textContent = `Correct answer: "${correctAnswer}". Try again!`;
    feedback.style.color = "red";
  }
});

const answerField = document.getElementById("answer");
function inputSpecialCharacter() {}

const specialChars = document.getElementsByClassName("letter-btn");

Array.from(specialChars).forEach((specialChar) => {
  specialChar.addEventListener("click", (e) => {
    answerField.value += e.target.textContent; // value, not textContent
  });
});
