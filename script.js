import { verbs, presentVerbs, futurVerbs, tenses } from "./verbs.js";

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
  tenseElement.textContent = chosenTense.name;
}

const verbElement = document.getElementById("verb");
function randVerb(verbs) {
  let chosenVerb = verbs[Math.floor(Math.random() * verbs.length)];
  verbElement.textContent = chosenVerb.name;
}

// Shuffle on load:
randVerb(verbs);
randPronoun(pronouns);

// shuffle buttons:
document.getElementById("shuffleVerb").addEventListener("click", (e) => {
  randVerb(verbs);
});
document.getElementById("shufflePronoun").addEventListener("click", (e) => {
  randPronoun(pronouns);
});

// INPUT/ OUTPUT:
// Check Answers:

function fetchAnswer(verbText, pronoun) {
  console.log(verbText);
  console.log(pronoun);
  let verb = verbs.find((v) => v.name === verbText);
  console.log(verb);
  return verb[pronoun]; // use brackets to use a var value as a property
}

function checkInput(input, pronoun, verbText) {
  return fetchAnswer(verbText, pronoun) === input;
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
    let correctAnswer = fetchAnswer(
      verbElement.textContent,
      pronounElement.textContent,
    ); // breaking
    console.log(`${correctAnswer} is the correctAnswer`);
    feedback.textContent = `Correct answer: "${correctAnswer}". Try again!`;
    feedback.style.color = "red";
  }
  console.log("ended");
});

const answerField = document.getElementById("answer");
function inputSpecialCharacter() {}

const specialChars = document.getElementsByClassName("letter-btn");

Array.from(specialChars).forEach((specialChar) => {
  specialChar.addEventListener("click", (e) => {
    answerField.value += e.target.textContent;
    console.log(answerField.value); // value, not textContent
  });
});
